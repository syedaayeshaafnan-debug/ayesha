import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { LOOKBOOK_LOOKS, PRODUCTS } from '../data/catalog';
import { Product, ShadeVariant } from '../types/shop';
import { formatINR } from '../utils/whatsapp';
import { ProductMedia } from '../components/ProductArtwork';

interface LookbookPageProps {
  onSelectProduct: (productId: string) => void;
  onAddMultipleToBag: (entries: { product: Product; shade: ShadeVariant }[]) => void;
}

export function LookbookPage({
  onSelectProduct,
  onAddMultipleToBag,
}: LookbookPageProps) {
  const [addedLookId, setAddedLookId] = useState<string | null>(null);

  const handleAddLook = (lookId: string, lookProducts: Product[]) => {
    onAddMultipleToBag(
      lookProducts.map((product) => ({
        product,
        shade: product.shades[0],
      }))
    );
    setAddedLookId(lookId);
    window.setTimeout(() => setAddedLookId(null), 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="border-b border-[#E3EDF5] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DB2777]">
          Curated Editorial Looks
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#132033]">
          The Sky & Rose Lookbook
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#526277] max-w-2xl">
          Complete makeup rituals designed by our studio artists. Add an entire curated look to
          your bag in one click, or customize individual shades before sending your WhatsApp
          order.
        </p>
      </div>

      <div className="mt-10 space-y-14">
        {LOOKBOOK_LOOKS.map((look) => {
          const lookProducts = look.productIds
            .map((id) => PRODUCTS.find((p) => p.id === id))
            .filter((p): p is Product => Boolean(p));

          const lookTotal = lookProducts.reduce((sum, p) => sum + p.price, 0);
          const isSky = look.accentTone === 'sky';

          return (
            <section
              key={look.id}
              className={`rounded-2xl border p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch ${
                isSky
                  ? 'bg-[#F5FAFE] border-[#DCEBF7]'
                  : 'bg-[#FDF4F8] border-[#F8DCE9]'
              }`}
            >
              <div className="lg:col-span-5">
                <div className="h-full min-h-[300px] max-h-[460px] rounded-xl overflow-hidden border border-white bg-white">
                  {look.image && (
                    <img
                      src={look.image}
                      alt={look.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      isSky ? 'text-[#0284C7]' : 'text-[#DB2777]'
                    }`}
                  >
                    {look.season}
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#132033]">
                    {look.title}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-[#334155]">{look.subtitle}</p>
                  <p className="mt-2 text-sm text-[#526277] leading-relaxed">{look.story}</p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {lookProducts.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => onSelectProduct(product.id)}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white border border-[#E3EDF5] hover:border-[#0284C7] text-left transition-colors cursor-pointer"
                      >
                        <div className="w-14 h-12 rounded-lg overflow-hidden bg-[#F3F8FC] shrink-0">
                          <ProductMedia product={product} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#132033] truncate">
                            {product.name}
                          </p>
                          <p className="mt-0.5 text-xs text-[#64748B] tabular-nums">
                            {product.shades[0].name} · {formatINR(product.price)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-black/5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#64748B]">Complete 4-piece ritual</p>
                    <p className="text-lg font-semibold text-[#132033] tabular-nums">
                      {formatINR(lookTotal)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddLook(look.id, lookProducts)}
                    className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg text-white text-sm font-semibold transition-colors cursor-pointer ${
                      isSky
                        ? 'bg-[#0284C7] hover:bg-[#0369A1]'
                        : 'bg-[#DB2777] hover:bg-[#BE185D]'
                    }`}
                  >
                    {addedLookId === look.id ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Full Look Added</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                        <span>Add Complete Look to Bag</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
