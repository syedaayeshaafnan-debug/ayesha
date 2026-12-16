import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { Product, ShadeVariant } from '../types/shop';
import { formatINR } from '../utils/whatsapp';
import { ProductMedia } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (productId: string) => void;
  onAddToBag: (product: Product, shade: ShadeVariant) => void;
}

export function ProductCard({
  product,
  onSelectProduct,
  onAddToBag,
}: ProductCardProps) {
  const [selectedShadeId, setSelectedShadeId] = useState(product.shades[0].id);
  const [justAdded, setJustAdded] = useState(false);

  const selectedShade =
    product.shades.find((s) => s.id === selectedShadeId) || product.shades[0];

  const handleQuickAdd = () => {
    onAddToBag(product, selectedShade);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col bg-white border border-[#E3EDF5] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-16px_rgba(2,132,199,0.22)]">
      {/* 4:3 Image Frame */}
      <button
        type="button"
        onClick={() => onSelectProduct(product.id)}
        aria-label={`View ${product.name}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F8FC] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0284C7]"
      >
        <ProductMedia product={product} />
      </button>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
          <div className="flex items-center gap-1.5 uppercase tracking-wider font-medium">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.volume}</span>
          </div>
          {product.tag && (
            <span className="text-[11px] font-medium text-[#DB2777] whitespace-nowrap">
              {product.tag}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelectProduct(product.id)}
          className="mt-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
        >
          <h3 className="text-base font-semibold text-[#132033] group-hover:text-[#0284C7] transition-colors">
            {product.name}
          </h3>
        </button>

        <p className="mt-1 text-sm text-[#526277] line-clamp-2 leading-relaxed">
          {product.tagline}
        </p>

        {/* Interactive Shade Selector */}
        <div className="mt-4 flex items-center gap-2">
          <div className="flex items-center gap-1.5" role="group" aria-label={`Shades for ${product.name}`}>
            {product.shades.map((shade) => {
              const active = shade.id === selectedShade.id;
              return (
                <button
                  key={shade.id}
                  type="button"
                  onClick={() => setSelectedShadeId(shade.id)}
                  title={shade.name}
                  aria-label={`Select shade ${shade.name}`}
                  aria-pressed={active}
                  className={`w-5 h-5 rounded-full transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${
                    active ? 'ring-2 ring-offset-2 ring-[#DB2777] scale-105' : 'ring-1 ring-[#CBD5E1] hover:scale-105'
                  }`}
                  style={{ backgroundColor: shade.hex }}
                />
              );
            })}
          </div>
          <span className="text-xs text-[#526277] truncate">{selectedShade.name}</span>
        </div>

        {/* Baseline Price + Action */}
        <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-[#F0F5FA]">
          <span className="text-[15px] font-semibold text-[#132033] tabular-nums">
            {formatINR(product.price)}
          </span>
          <button
            type="button"
            onClick={handleQuickAdd}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777] ${
              justAdded
                ? 'bg-[#DB2777] text-white'
                : 'bg-[#EEF7FC] text-[#0369A1] hover:bg-[#0284C7] hover:text-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
