import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { products, getProduct } from '@/data/products';
import ProductDetailView from '@/components/ProductDetailView';

type Props = { params: Promise<{ slug: string }> };

const legacyAliases = [
  'floor-drain-304',
  'hexdrainer',
  'drain',
  'multi-stage-filtration',
  'hextank',
  'water-filtration',
  'filtration',
  'filter',
  'smart-lifting-pumps',
  'hexpumps',
  'pumps',
  'pump',
  'instant-water-heaters',
  'heaters',
  'heater',
  'hood-premium',
  'hood-tshape',
  'hood-compact',
  'hex-hood',
  'hoods',
  'silent-inline-fan',
  'hexfan',
  'ceiling-fans',
  'tornado-roof-extractor',
  'raptor-heavy-duty',
  'raptor',
  'tornado',
  'hexflex',
  'hexbond',
  'hexbond2',
  'hexpro',
];

export async function generateStaticParams() {
  const official = products.map((p) => ({ slug: p.slug }));
  const aliases = legacyAliases.map((slug) => ({ slug }));
  return [...official, ...aliases];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const p = getProduct(resolvedParams.slug);
  if (!p) {
    return {
      title: 'Product Not Found | HEX Industrial KSA',
    };
  }

  const titleAr = p.nameAr || p.name;
  const titleEn = p.name;
  const description = p.introAr || p.intro;

  return {
    title: `${titleAr} (${titleEn}) | منتجات HEX الهندسية المعتمدة بالسعودية`,
    description,
    openGraph: {
      title: `${titleAr} | HEX Saudi Arabia`,
      description,
      images: p.image ? [{ url: p.image }] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const p = getProduct(resolvedParams.slug);
  if (!p) notFound();

  // Find related products: preferably from same subcategory, otherwise from same main category
  const sameSub = products.filter(
    (x) => x.subcategory === p.subcategory && x.slug !== p.slug
  );
  const sameMain = products.filter(
    (x) => x.mainCategory === p.mainCategory && x.slug !== p.slug && !sameSub.includes(x)
  );

  const related = [...sameSub, ...sameMain].slice(0, 3);

  return <ProductDetailView product={p} relatedProducts={related} />;
}
