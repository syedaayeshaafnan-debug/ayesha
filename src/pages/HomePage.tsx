import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  EDITORIAL_PORTRAIT_IMAGE,
  HERO_CAMPAIGN_IMAGE,
  PRODUCTS,
} from '../data/catalog';
import { PageRoute, Product, ShadeVariant } from '../types/shop';
import { ProductCard } from '../components/ProductCard';
import { OWNER_DISPLAY_PHONE, OWNER_WHATSAPP_NUMBER } from '../utils/whatsapp';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectProduct: (productId: string) => void;
  onAddToBag: (product: Product, shade: ShadeVariant) => void;
}

export function HomePage({
  onNavigate,
  onSelectProduct,
  onAddToBag,
}: HomePageProps) {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 3);
  const conciergeUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Ayesha Beauty Products, I need help picking shades for my skin tone.'
  )}`;

  return (
    <div>
      {/* Section 1: Storefront Split Hero */}
      <section className="relative bg-gradient-to-br from-[#F2F8FD] via-[#FCFDFF] to-[#FDF2F7] border-b border-[#E3EDF5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0284C7]">
              Ayesha Beauty Products · Beauty Edit
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#132033] leading-[1.12] [text-wrap:balance]">
              Breathable color, tailored for luminous skin.
            </h1>
            <p className="mt-5 text-base text-[#475569] leading-relaxed max-w-md">
              Small-batch, skin-first vegan color cosmetics personally shade-matched on WhatsApp for
              12+ hour humidity-proof wear. Silk-finish foundations, rosewater cheek palettes, and
              velvet lipsticks starting at ₹699, confirmed directly with our boutique owner.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#DB2777] hover:bg-[#BE185D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('lookbook')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#CBDCEB] bg-white hover:bg-[#EEF7FC] text-[#132033] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View Lookbook</span>
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E3EDF5] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#64748B]">
              <span>5/5 Rated (100 Reviews)</span>
              <span aria-hidden="true">·</span>
              <span>100% Vegan &amp; Cruelty-Free</span>
              <span aria-hidden="true">·</span>
              <span>Free Delivery Over ₹1,499</span>
              <span aria-hidden="true">·</span>
              <span>WhatsApp Order Line: {OWNER_DISPLAY_PHONE}</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full min-h-[300px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-[#DCE8F2] bg-[#EAF4FB]">
              <img
                src={HERO_CAMPAIGN_IMAGE}
                alt="Ayesha Beauty Products signature sky blue cushion compacts, glass foundations, and rose pink velvet lipsticks"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Featured Signature Collection */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E3EDF5]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DB2777]">
              Signature Trio
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#132033]">
              Featured Bestsellers
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Browse all 8 essentials</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onAddToBag={onAddToBag}
            />
          ))}
        </div>
      </section>

      {/* Section 3: Atelier Craftsmanship & Personal WhatsApp Concierge */}
      <section className="bg-[#F6FAFD] border-t border-[#E3EDF5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5">
            <div className="h-full min-h-[340px] max-h-[520px] rounded-2xl overflow-hidden border border-[#DCE8F2] bg-[#EAF4FB]">
              <img
                src={EDITORIAL_PORTRAIT_IMAGE}
                alt="Editorial beauty portrait showcasing luminous glass skin, rose satin lips, and sky shimmer eyeliner"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
              Boutique Philosophy
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#132033] [text-wrap:balance]">
              Shade-matched personally before your parcel ships.
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Every complexion behaves differently under real daylight and humid evenings. At
              Ayesha Beauty Products, your order connects straight to our founder’s WhatsApp desk, so
              if you want a quick undertone check or custom bridal gift wrapping, you speak
              directly with a makeup specialist rather than an automated bot.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white border border-[#E3EDF5]">
                <p className="text-lg font-semibold text-[#132033] tabular-nums">12+ hrs</p>
                <p className="mt-1 text-xs text-[#64748B]">Humidity-tested wear without creasing</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#E3EDF5]">
                <p className="text-lg font-semibold text-[#132033]">100% Vegan</p>
                <p className="mt-1 text-xs text-[#64748B]">Paraben-free & cruelty-free pigments</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#E3EDF5]">
                <p className="text-lg font-semibold text-[#132033]">Direct Desk</p>
                <p className="mt-1 text-xs text-[#64748B]">Instant order confirmation on WhatsApp</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={conciergeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Ask for Shade Match</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="text-sm font-semibold text-[#DB2777] hover:text-[#BE185D] transition-colors cursor-pointer"
              >
                Read Our Brand Story
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
