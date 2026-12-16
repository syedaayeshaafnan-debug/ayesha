import { useState } from 'react';
import { ArrowLeft, Check, MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { Product, ShadeVariant } from '../types/shop';
import { buildSingleProductWhatsAppUrl, formatINR } from '../utils/whatsapp';
import { ProductMedia } from '../components/ProductArtwork';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  productId: string;
  onBackToShop: () => void;
  onSelectProduct: (productId: string) => void;
  onAddToBag: (product: Product, shade: ShadeVariant, quantity: number) => void;
}

export function ProductDetailPage({
  productId,
  onBackToShop,
  onSelectProduct,
  onAddToBag,
}: ProductDetailPageProps) {
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
  const [selectedShadeId, setSelectedShadeId] = useState(product.shades[0].id);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'how-to-use'>(
    'description'
  );
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedShade =
    product.shades.find((s) => s.id === selectedShadeId) || product.shades[0];

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const directWhatsAppUrl = buildSingleProductWhatsAppUrl(
    product.name,
    selectedShade.name,
    product.price,
    quantity
  );

  const handleAdd = () => {
    onAddToBag(product, selectedShade, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <button
        type="button"
        onClick={onBackToShop}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0284C7] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to Shop</span>
      </button>

      {/* Contiguous Purchase Module */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Sticky Media */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#DCE8F2] bg-[#F3F8FC]">
            <ProductMedia product={product} />
          </div>
        </div>

        {/* Right: Purchase Details */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#64748B]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.volume}</span>
              {product.tag && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#DB2777]">{product.tag}</span>
                </>
              )}
            </div>

            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#132033]">
              {product.name}
            </h1>

            <p className="mt-2 text-base text-[#526277] leading-relaxed">
              {product.tagline}
            </p>

            <p className="mt-4 text-2xl font-semibold text-[#132033] tabular-nums">
              {formatINR(product.price)}
            </p>
          </div>

          {/* Shade Picker */}
          <div className="pt-4 border-t border-[#E3EDF5]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-wider text-[#334155]">
                Selected Shade
              </span>
              <span className="text-[#475569]">
                {selectedShade.name} · {selectedShade.finish}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              {product.shades.map((shade) => {
                const active = shade.id === selectedShade.id;
                return (
                  <button
                    key={shade.id}
                    type="button"
                    onClick={() => setSelectedShadeId(shade.id)}
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#DB2777] bg-[#FDF2F7] text-[#9D174D]'
                        : 'border-[#DCE7F2] bg-white text-[#475569] hover:border-[#0284C7]'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/10 shrink-0"
                      style={{ backgroundColor: shade.hex }}
                    />
                    <span>{shade.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Primary CTAs */}
          <div className="pt-4 border-t border-[#E3EDF5] space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center border border-[#DCE7F2] rounded-lg bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-11 flex items-center justify-center text-[#475569] hover:text-[#132033] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums text-[#132033]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-11 h-11 flex items-center justify-center text-[#475569] hover:text-[#132033] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 min-w-[190px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>Add to Bag · {formatINR(product.price * quantity)}</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#DB2777] hover:bg-[#BE185D] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Instant Order via WhatsApp</span>
            </a>

            <p className="text-xs text-[#64748B]">
              Cash on Delivery & UPI accepted · Free delivery on orders above ₹1,499
            </p>
          </div>

          {/* Formulation & Application Details */}
          <div className="pt-4 border-t border-[#E3EDF5]">
            <div className="flex items-center gap-4 border-b border-[#E3EDF5]">
              {(
                [
                  { id: 'description', label: 'Formula Story' },
                  { id: 'ingredients', label: 'Key Ingredients' },
                  { id: 'how-to-use', label: 'How to Apply' },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                      active
                        ? 'border-[#DB2777] text-[#DB2777]'
                        : 'border-transparent text-[#64748B] hover:text-[#132033]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-4 text-sm text-[#475569] leading-relaxed">
              {activeTab === 'description' && <p>{product.description}</p>}
              {activeTab === 'ingredients' && <p>{product.ingredients}</p>}
              {activeTab === 'how-to-use' && <p>{product.howToUse}</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Related Items */}
      <section className="mt-16 pt-12 border-t border-[#E3EDF5]">
        <h2 className="font-display text-2xl font-semibold text-[#132033]">
          Pairs Effortlessly With
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-7">
          {relatedProducts.map((rel) => (
            <ProductCard
              key={rel.id}
              product={rel}
              onSelectProduct={onSelectProduct}
              onAddToBag={(p, shade) => onAddToBag(p, shade, 1)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
