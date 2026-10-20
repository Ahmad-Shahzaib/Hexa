import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import T from '@/components/T';
import LazyImage from '@/components/LazyImage';
import { products, getProduct } from '@/data/products';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return {
    title: p?.nameAr ? `${p.nameAr} | ${p.name}` : p?.name ?? 'Product Not Found',
    description: p?.introAr || p?.intro,
  };
}

export default async function ProductDetail({ params }: Props) {
  const resolvedParams = await params;
  const p = getProduct(resolvedParams.slug);
  if (!p) notFound();

  const related = products
    .filter((x) => x.category === p.category && x.slug !== p.slug)
    .slice(0, 3);

  return (
    <div className="w-full">
      {/* Breadcrumb Header */}
      <section className="relative w-full bg-surface-container-lowest py-8 md:py-12 border-b border-surface-container-high">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-xs">
          <div className="flex items-center gap-2 font-label-technical text-label-technical text-tertiary">
            <Link href="/" className="hover:text-primary transition-colors">
              <T ar="الرئيسية" en="Home" />
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary transition-colors">
              <T ar="المنتجات" en="Products" />
            </Link>
            <span>/</span>
            <span className="text-secondary font-bold">{p.tag}</span>
          </div>

          <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold mt-2">
            <T ar={p.nameAr || p.name} en={p.name} />
          </h1>
        </div>
      </section>

      {/* Product Content Details */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
            {/* Image Column */}
            <div className="lg:col-span-6 bg-surface-container-low p-space-sm rounded-xl shadow-lg border border-surface-container-high overflow-hidden">
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-surface-container-high">
                <LazyImage
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover"
                  priority
                />
                <span className="absolute top-3 right-3 font-label-metric text-label-metric px-3 py-1 rounded bg-surface-container-lowest/90 text-secondary font-bold backdrop-blur-sm">
                  {p.tag}
                </span>
              </div>
            </div>

            {/* Description Column */}
            <div className="lg:col-span-6 space-y-space-md">
              <div className="space-y-space-xs">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-secondary font-label-technical text-label-technical">
                  <span>SBC 501 / SASO APPROVED</span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
                  <T ar="المواصفات الفنية والمميزات" en="Technical Specifications & Features" />
                </h2>
                <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary leading-relaxed">
                  <T ar={p.introAr || p.intro} en={p.intro} />
                </p>
              </div>

              {/* Feature Points */}
              <div className="space-y-2 p-space-md rounded-xl bg-surface-container-low border border-surface-container-high">
                <span className="font-label-technical text-label-technical text-secondary font-bold block mb-2">
                  KEY ADVANTAGES
                </span>
                <ul className="space-y-2 font-body-sm text-body-sm text-tertiary">
                  {p.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[18px]">check_circle</span>
                      <span>
                        <T ar={p.featuresAr?.[i] || feat} en={feat} />
                      </span>
                    </li>
                  ))}
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-[18px]">verified_user</span>
                    <span>
                      <T
                        ar="ضمان 5 سنوات استبدال فوري معتمد من المعرض"
                        en="5-Year immediate replacement certified showroom warranty"
                      />
                    </span>
                  </li>
                </ul>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={`/contact?product=${encodeURIComponent(p.name)}`}
                  className="px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-body-md text-body-md font-bold shadow-md hover:bg-inverse-primary transition-all flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-lg">request_quote</span>
                  <span><T ar="طلب تسعيرة لهذا المنتج" en="Request Product Quote" /></span>
                </Link>
                <Link
                  href="/cfm-calculator"
                  className="px-6 py-3 rounded-full bg-surface-container-high text-on-surface font-body-md text-body-md font-semibold hover:bg-surface-bright transition-all flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-secondary text-lg">calculate</span>
                  <span><T ar="حساب سعة CFM المطلوبة" en="Calculate Required CFM" /></span>
                </Link>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div className="space-y-space-md pt-space-lg border-t border-surface-container-high">
              <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                <T ar="منتجات ذات صلة" en="Related Systems" />
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-md">
                {related.map((item) => (
                  <ProductCard key={item.slug} product={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
