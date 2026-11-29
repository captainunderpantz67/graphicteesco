// Shopify Storefront API client. Used at build time (product/collection pages)
// and in the browser (cart). The Storefront token is public and read-only by design.
//
// Until the store exists, no env vars are set and every call returns sample data,
// so the site builds and previews. Sample products are flagged `sample: true`.

import variantPhotos from '../data/variant-photos.json';
import { reprice, beforeCutoff } from './price';
const DOMAIN = import.meta.env.PUBLIC_SHOPIFY_STORE_DOMAIN as string | undefined;
const TOKEN = import.meta.env.PUBLIC_SHOPIFY_STOREFRONT_TOKEN as string | undefined;
const API_VERSION = '2026-01';

export const shopifyConnected = Boolean(DOMAIN && TOKEN);

export interface Money { amount: string; currencyCode: string }
export interface Variant { id: string; title: string; availableForSale: boolean; price: Money; compareAtPrice?: Money | null; selectedOptions: { name: string; value: string }[]; image?: { url: string } | null; photoless?: boolean }
export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  productType: string;
  createdAt?: string;
  featuredImage: { url: string; altText: string | null; width: number; height: number } | null;
  images: { url: string; altText: string | null; width: number; height: number }[];
  priceRange: { minVariantPrice: Money };
  options: { name: string; values: string[] }[];
  variants: Variant[];
  collections?: string[]; // collection handles
  seo?: { title: string | null; description: string | null };
  sample?: boolean;
}

export async function storefront<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  if (!shopifyConnected) throw new Error('Shopify not connected');
  const res = await fetch(`https://${DOMAIN}/api/${API_VERSION}/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': TOKEN! },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  return json.data as T;
}

const PRODUCT_FIELDS = `
  id handle title description descriptionHtml productType createdAt
  seo { title description }
  featuredImage { url altText width height }
  images(first: 120) { nodes { url altText width height } }
  priceRange { minVariantPrice { amount currencyCode } }
  options { name values }
  variants(first: 250) { nodes { id title availableForSale price { amount currencyCode } compareAtPrice { amount currencyCode } selectedOptions { name value } image { url } } }
  collections(first: 20) { nodes { handle } }
`;

type RawProduct = Omit<Product, 'images' | 'variants' | 'collections'> & { images: { nodes: Product['images'] }; variants: { nodes: Variant[] }; collections: { nodes: { handle: string }[] } };
// Honest compare-at (R12.1, FTC 16 CFR 233.1, Google sale_price rules): a product created after the sale
// started was never offered at the higher price, so its compare-at is dropped here, before the page, the
// schema or the feed can show it as a "was" price. Builders also clear it in Shopify; this guards the gap.
const SALE_START = Date.parse('2026-10-15T05:00:00Z');
const honestPrice = (p: RawProduct, v: Variant): Variant =>
  p.createdAt && Date.parse(p.createdAt) >= SALE_START ? { ...v, compareAtPrice: null } : v;
// Honest photos: a color with no mockup of its own inherits another color's photo from Printful (Maroon shows
// the Black shirt). scripts/variant-photo-audit.py works out which color each shared photo really shows;
// colors without one become photoless (the page doesn't jump to a wrong photo, the feed leaves them out).
const honestPhoto = (p: RawProduct, v: Variant): Variant => {
  const map = (variantPhotos as Record<string, Record<string, string | null>>)[p.handle];
  const color = v.selectedOptions.find((o) => /colou?r/i.test(o.name))?.value;
  if (!map || !color || !(color in map)) return v;
  const url = map[color];
  return url ? { ...v, image: { url: v.image?.url.startsWith(url) ? v.image.url : url } } : { ...v, image: null, photoless: true };
};
const honest = (p: RawProduct): Variant[] => p.variants.nodes.map((v) => honestPhoto(p, honestPrice(p, v)));
// Dec 1 price flip for Shopify copy (director 2026-11-29, R8.6/R9.3): product descriptions and SEO metas quote sale
// prices ("each crewneck is $34.99"), and #1084 only repriced src/ copy. Run them through the same reprice() at build
// time so the page, FAQPage schema and feed say the December price after the sale. Flat-price items keep their copy.
const FLAT_HANDLE = /-(mug|ornament|socks|boxer-briefs|sweatpants|long-sleeve-tee|baby-bodysuit|aop-zip-hoodie|pump-cover)$|essentials/;
// After the Christmas cutoff (Dec 5), product copy says "order by about December 8" in dozens of shapes. Swap each
// whole sentence that makes that promise for one honest line, before reprice() runs (its clause rules are written for
// src/ copy and leave fragments in product templates).
const CUT_LINE = 'Ordering after December 4 may miss Christmas delivery.';
const PROMISE = /\b(order|ordering)\b[^.]{0,60}?\bby (about |Friday, )?(December [48]|early December)\b/i;
const cutText = (t: string) => t.split(/(?<!\bCo\.)(?<=[.!?])\s+(?=[A-Z])/).map((x) => (PROMISE.test(x) ? CUT_LINE : x)).join(' ').replace(new RegExp(`(${CUT_LINE.replace(/\./g, '\\.')} ?){2,}`, 'g'), CUT_LINE + ' ');
const cutCopy = (s: string) => (beforeCutoff() || !s ? s : /</.test(s) ? s.replace(/>([^<]+)</g, (_m, t: string) => '>' + cutText(t) + '<') : cutText(s));
const rp = (s: string) => reprice(cutCopy(s));
const honestCopy = (p: RawProduct): RawProduct => {
  const f = FLAT_HANDLE.test(p.handle) || /pump[- ]cover/i.test(p.title) ? cutCopy : rp;
  return {
    ...p,
    description: f(p.description ?? ''),
    descriptionHtml: f(p.descriptionHtml ?? ''),
    seo: p.seo ? { title: p.seo.title ? f(p.seo.title) : p.seo.title, description: p.seo.description ? f(p.seo.description) : p.seo.description } : p.seo,
  };
};
const flat = (raw: RawProduct): Product => { const p = honestCopy(raw); return { ...p, images: p.images.nodes, variants: honest(p), collections: p.collections.nodes.map((c) => c.handle) }; };

export async function getCollectionProducts(handle: string, first = 48): Promise<Product[]> {
  if (!shopifyConnected) return sampleProducts(handle);
  const data = await storefront<{ collection: { products: { nodes: RawProduct[] } } | null }>(
    `query($handle: String!, $first: Int!) { collection(handle: $handle) { products(first: $first) { nodes { ${PRODUCT_FIELDS} } } } }`,
    { handle, first },
  );
  return (data.collection?.products.nodes ?? []).map(flat);
}

export async function getAllProducts(): Promise<Product[]> {
  if (!shopifyConnected) return [];
  const out: Product[] = [];
  let after: string | null = null;
  for (;;) {
    const data: { products: { nodes: RawProduct[]; pageInfo: { hasNextPage: boolean; endCursor: string } } } = await storefront(
      `query($after: String) { products(first: 100, after: $after) { nodes { ${PRODUCT_FIELDS} } pageInfo { hasNextPage endCursor } } }`,
      { after },
    );
    out.push(...data.products.nodes.map(flat));
    if (!data.products.pageInfo.hasNextPage) break;
    after = data.products.pageInfo.endCursor;
  }
  return out;
}

export const formatPrice = (m: Money) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: m.currencyCode }).format(Number(m.amount));

// ---- Sample data (pre-launch only) ----
function sampleProducts(handle: string): Product[] {
  const hoodie = handle.includes('hood');
  return Array.from({ length: 4 }, (_, i) => ({
    id: `sample-${handle}-${i}`,
    handle: `sample-${handle}-${i + 1}`,
    title: `Sample Design ${i + 1}`,
    description: 'Placeholder until the Shopify store is connected.',
    descriptionHtml: '<p>Placeholder until the Shopify store is connected.</p>',
    productType: hoodie ? 'Hoodie' : 'T-Shirt',
    featuredImage: null,
    images: [],
    priceRange: { minVariantPrice: { amount: hoodie ? '49.00' : '29.00', currencyCode: 'USD' } },
    options: [{ name: 'Size', values: ['S', 'M', 'L', 'XL', '2XL'] }],
    variants: [],
    sample: true,
  }));
}
