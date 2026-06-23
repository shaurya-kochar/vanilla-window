'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';
import { getProductBySlug, allProducts } from '@/data/collections';
import { luxuryEase } from '@/lib/animations';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="min-h-screen bg-vanilla flex items-center justify-center pt-24">
        <div className="text-center">
          <h1 className="font-heading text-4xl text-charcoal mb-4">
            Creation Not Found
          </h1>
          <p className="font-body text-charcoal-light mb-8">
            The creation you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/collections"
            className="inline-flex px-8 py-3 bg-burgundy text-vanilla font-body text-xs uppercase tracking-[0.2em]"
          >
            View Collections
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = allProducts
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 3);

  return (
    <>
      {/* Hero Gallery */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24 bg-vanilla">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: luxuryEase }}
            >
              <div
                className="relative aspect-[3/4] overflow-hidden mb-4"
                style={{ borderRadius: '50% 50% 0 0 / 20% 20% 0 0' }}
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              {product.gallery.length > 1 && (
                <div className="grid grid-cols-3 gap-3">
                  {product.gallery.slice(0, 3).map((img, i) => (
                    <div key={i} className="relative aspect-square overflow-hidden">
                      <Image
                        src={img}
                        alt={`${product.name} view ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 33vw, 17vw"
                      />
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: luxuryEase }}
              className="flex flex-col justify-center"
            >
              <span className="font-body text-[10px] uppercase tracking-[0.3em] text-burgundy/60 mb-3">
                {product.subtitle}
              </span>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1] mb-4">
                {product.name}
              </h1>
              <p className="font-heading text-2xl text-burgundy mb-8">
                {product.price}
              </p>
              <div className="luxury-separator mb-8" />
              <p className="font-body text-base text-charcoal-light leading-relaxed mb-8">
                {product.longDescription}
              </p>

              {/* Enquire Button */}
              <Link
                href="/celebrations"
                className="inline-flex items-center justify-center px-10 py-4 bg-burgundy text-vanilla font-body text-xs uppercase tracking-[0.2em] hover:bg-burgundy-dark transition-colors duration-500 w-fit"
              >
                Enquire About This Creation
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28 bg-beige">
        <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
          <SectionReveal>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
              The Story
            </span>
            <p className="font-heading text-xl md:text-2xl text-charcoal italic leading-relaxed">
              {product.story}
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Ingredients */}
      <section className="py-20 md:py-28 bg-vanilla">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <SectionReveal>
            <div className="text-center mb-12">
              <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
                Ingredients
              </span>
              <EditorialHeading
                as="h2"
                className="text-3xl md:text-4xl text-charcoal"
              >
                Crafted <span className="italic text-burgundy">With</span>
              </EditorialHeading>
            </div>
          </SectionReveal>
          <SectionReveal>
            <div className="flex flex-wrap justify-center gap-4">
              {product.ingredients.map((ingredient) => (
                <span
                  key={ingredient}
                  className="px-6 py-3 border border-beige-dark font-body text-sm text-charcoal-light"
                >
                  {ingredient}
                </span>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Occasions */}
      <section className="py-20 md:py-28 bg-beige">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <SectionReveal>
            <div className="text-center mb-12">
              <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
                Perfect For
              </span>
              <EditorialHeading
                as="h2"
                className="text-3xl md:text-4xl text-charcoal"
              >
                Ideal <span className="italic text-burgundy">Occasions</span>
              </EditorialHeading>
            </div>
          </SectionReveal>
          <SectionReveal>
            <div className="flex flex-wrap justify-center gap-4">
              {product.occasions.map((occasion) => (
                <span
                  key={occasion}
                  className="px-6 py-3 bg-vanilla font-body text-sm text-charcoal-light"
                >
                  {occasion}
                </span>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-20 md:py-28 bg-vanilla">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-14">
              <SectionReveal>
                <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
                  You May Also Love
                </span>
                <EditorialHeading
                  as="h2"
                  className="text-3xl md:text-4xl text-charcoal"
                >
                  More <span className="italic text-burgundy">Creations</span>
                </EditorialHeading>
              </SectionReveal>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {relatedProducts.map((rp) => (
                <SectionReveal key={rp.slug}>
                  <Link href={`/collections/${rp.slug}`} className="group block">
                    <div
                      className="relative aspect-[3/4] overflow-hidden mb-4"
                      style={{ borderRadius: '50% 50% 0 0 / 25% 25% 0 0' }}
                    >
                      <Image
                        src={rp.image}
                        alt={rp.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <h3 className="font-heading text-xl text-charcoal group-hover:text-burgundy transition-colors duration-400">
                      {rp.name}
                    </h3>
                    <p className="font-body text-sm text-charcoal-light">
                      {rp.price}
                    </p>
                  </Link>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
