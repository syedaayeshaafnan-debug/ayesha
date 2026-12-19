import { ArrowRight } from 'lucide-react';
import { EDITORIAL_PORTRAIT_IMAGE, HERO_CAMPAIGN_IMAGE } from '../data/catalog';
import { PageRoute } from '../types/shop';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-14">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
            About Ayesha Beauty Products
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#132033] [text-wrap:balance]">
            Thoughtful color cosmetics designed for real light and everyday grace.
          </h1>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Founded in 2026, Ayesha Beauty Products began with a clear conviction: beauty shopping
            should feel like visiting an attentive personal boutique rather than navigating noisy
            marketplaces. Our sky-blue and rose-pink palette reflects that balance: fresh, calming
            skincare foundations paired with joyful, expressive pigments.
          </p>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Supported by our dedicated 5-person studio team, every lipstick, serum primer, and
            blush quartet in our collection is small-batch formulated without parabens, mineral oil,
            or heavy fragrance, tested to stay luminous through warm afternoons and celebratory
            evenings alike, and backed by a 5/5 rating across 100 verified customer reviews.
          </p>

          <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-[#F5FAFE] border border-[#DCEBF7]">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
                Founded
              </dt>
              <dd className="mt-1 text-base font-semibold text-[#132033] tabular-nums">2026</dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FDF4F8] border border-[#F8DCE9]">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#DB2777]">
                Studio Team
              </dt>
              <dd className="mt-1 text-base font-semibold text-[#132033] tabular-nums">5 Specialists</dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F5FAFE] border border-[#DCEBF7]">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
                Trust Rating
              </dt>
              <dd className="mt-1 text-base font-semibold text-[#132033] tabular-nums">5/5 (100 Reviews)</dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FDF4F8] border border-[#F8DCE9]">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#DB2777]">
                Starting Price
              </dt>
              <dd className="mt-1 text-base font-semibold text-[#132033] tabular-nums">₹699</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#DB2777] hover:bg-[#BE185D] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Explore the Collection</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 rounded-lg border border-[#DCE7F2] bg-white hover:bg-[#EEF7FC] text-[#132033] text-sm font-medium transition-colors cursor-pointer"
            >
              Visit Contact Desk
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#DCE8F2] bg-[#EAF4FB]">
            <img
              src={HERO_CAMPAIGN_IMAGE}
              alt="Ayesha Beauty Products studio cosmetic showcase"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#E3EDF5] pt-12">
        <div className="p-6 rounded-2xl bg-[#F5FAFE] border border-[#DCEBF7]">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
            01. Clean Formulation
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold text-[#132033]">
            Skin-First Pigments
          </h2>
          <p className="mt-2 text-sm text-[#475569] leading-relaxed">
            Enriched with hyaluronic acid, rosehip oil, and niacinamide so your makeup actively
            supports barrier hydration while you wear it.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#FDF4F8] border border-[#F8DCE9]">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#DB2777]">
            02. Inclusive Undertones
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold text-[#132033]">
            True-to-Skin Shades
          </h2>
          <p className="mt-2 text-sm text-[#475569] leading-relaxed">
            Balanced neutral, golden, and olive-friendly base shades plus rose-berry lip hues
            calibrated never to look ashy on warm complexions.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#F5FAFE] border border-[#DCEBF7]">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
            03. Direct Owner Care
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold text-[#132033]">
            WhatsApp Boutique Service
          </h2>
          <p className="mt-2 text-sm text-[#475569] leading-relaxed">
            Every website order routes straight to the Ayesha Beauty Products owner on WhatsApp for
            instant confirmation, shade guidance, and dispatch tracking.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-[#E3EDF5] bg-white p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-4">
          <div className="aspect-[3/4] max-h-[340px] rounded-xl overflow-hidden bg-[#EAF4FB]">
            <img
              src={EDITORIAL_PORTRAIT_IMAGE}
              alt="Ayesha Beauty Products editorial look"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="md:col-span-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#DB2777]">
            Founder’s Note
          </p>
          <blockquote className="mt-3 font-display text-2xl font-medium text-[#132033] leading-snug">
            “Makeup should feel light as air and personal as a handwritten note. When you order
            from Ayesha Beauty Products, our team personally checks every shade and wraps every box.”
          </blockquote>
          <p className="mt-4 text-sm font-medium text-[#64748B]">
            Ayesha Beauty Products · Beauty & Boutique Studio
          </p>
        </div>
      </section>
    </div>
  );
}
