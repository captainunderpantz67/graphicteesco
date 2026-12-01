#!/usr/bin/env python3
"""Dec 1 price flip in one Shopify bulk operation (#1123, director 2026-12-01).

1. Reads the price ERRORs from docs/cohesion-audit.json (run the audit first, after the sale end).
2. Pulls every variant id from the public Storefront API (shopify.public.json) and writes
   price-flip.jsonl: one productVariantsBulkUpdate per product, price = the audit's wanted
   price, compareAtPrice = null. A product whose variants are not all on the audit's "old"
   price is skipped and listed, never guessed.
3. Only if SHOPIFY_ADMIN_TOKEN (custom app, write_products) is in the environment: uploads the
   file and runs bulkOperationRunMutation, then polls until it finishes. The Shopify MCP refuses
   bulk mutations, so without the token the script stops after writing the file.
Never print or commit the token. Usage: python3 -I scripts/price-flip.py [out.jsonl]
"""
import json, os, re, sys, time, urllib.request, uuid

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pub = json.load(open(os.path.join(ROOT, 'shopify.public.json')))
SF = f"https://{pub['domain']}/api/2026-01/graphql.json"
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/price-flip.jsonl'


def post(url, body, headers):
    r = urllib.request.Request(url, json.dumps(body).encode(), {'Content-Type': 'application/json', **headers})
    return json.load(urllib.request.urlopen(r))


def sf(query, v):
    return post(SF, {'query': query, 'variables': v}, {'X-Shopify-Storefront-Access-Token': pub['storefrontToken']})


audit = json.load(open(os.path.join(ROOT, 'docs/cohesion-audit.json')))
targets = {}
for f in audit['findings']:
    m = f['level'] == 'ERROR' and re.match(r'Price (\S+)/(\S+) \(price/compare-at\) — should be (\S+)/- on', f['msg'])
    if m:
        targets[f['handle']] = (m.group(1), m.group(3))

Q = 'query($h:String!,$a:String){product(handle:$h){id variants(first:250,after:$a){pageInfo{hasNextPage endCursor} nodes{id price{amount}}}}}'
n = nv = 0
skipped = []
with open(OUT, 'w') as out:
    for h, (old, new) in targets.items():
        vs, a = [], None
        while True:
            p = sf(Q, {'h': h, 'a': a})['data']['product']
            vs += p['variants']['nodes']
            if not p['variants']['pageInfo']['hasNextPage']:
                break
            a = p['variants']['pageInfo']['endCursor']
        if any(abs(float(v['price']['amount']) - float(old)) > 0.001 for v in vs):
            skipped.append(h)
            continue
        out.write(json.dumps({'productId': p['id'], 'variants': [{'id': v['id'], 'price': new, 'compareAtPrice': None} for v in vs]}) + '\n')
        n += 1
        nv += len(vs)
print(f'{OUT}: {n} products, {nv} variants; skipped (mixed prices): {skipped}')

TOKEN = os.environ.get('SHOPIFY_ADMIN_TOKEN')
if not TOKEN or not n:
    print('No SHOPIFY_ADMIN_TOKEN in the environment: file written, bulk run not started.')
    sys.exit(0)
STORE = os.environ.get('SHOPIFY_ADMIN_DOMAIN', pub['domain'])
ADMIN = f'https://{STORE}/admin/api/2026-01/graphql.json'


def admin(q, v=None):
    d = post(ADMIN, {'query': q, 'variables': v or {}}, {'X-Shopify-Access-Token': TOKEN})
    if d.get('errors'):
        sys.exit(f"admin error: {d['errors']}")
    return d['data']


t = admin('mutation($f:String!){stagedUploadsCreate(input:[{resource:BULK_MUTATION_VARIABLES,filename:$f,mimeType:"text/jsonl",httpMethod:POST}]){stagedTargets{url parameters{name value}} userErrors{message}}}', {'f': 'price-flip.jsonl'})['stagedUploadsCreate']['stagedTargets'][0]
b = uuid.uuid4().hex
parts = []
for prm in t['parameters']:
    parts.append(f'--{b}\r\nContent-Disposition: form-data; name="{prm["name"]}"\r\n\r\n{prm["value"]}\r\n'.encode())
parts.append(f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="price-flip.jsonl"\r\nContent-Type: text/jsonl\r\n\r\n'.encode() + open(OUT, 'rb').read() + f'\r\n--{b}--\r\n'.encode())
urllib.request.urlopen(urllib.request.Request(t['url'], b''.join(parts), {'Content-Type': f'multipart/form-data; boundary={b}'}))
key = next(p['value'] for p in t['parameters'] if p['name'] == 'key')
M = 'mutation call($productId: ID!, $variants: [ProductVariantsBulkInput!]!) { productVariantsBulkUpdate(productId: $productId, variants: $variants) { userErrors { field message } } }'
r = admin('mutation($m:String!,$p:String!){bulkOperationRunMutation(mutation:$m,stagedUploadPath:$p){bulkOperation{id status} userErrors{message}}}', {'m': M, 'p': key})['bulkOperationRunMutation']
if r['userErrors']:
    sys.exit(f"bulk refused: {r['userErrors']}")
op = r['bulkOperation']['id']
print('bulk operation', op)
while True:
    time.sleep(10)
    s = admin('query($id:ID!){node(id:$id){... on BulkOperation{status objectCount errorCode}}}', {'id': op})['node']
    print(s)
    if s['status'] not in ('CREATED', 'RUNNING'):
        break
print('Now re-run node scripts/cohesion-audit.mjs: it should show 0 price errors.')
