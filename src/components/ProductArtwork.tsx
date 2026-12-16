import { useState } from 'react';
import { Product } from '../types/shop';

interface ProductMediaProps {
  product: Pick<Product, 'name' | 'image' | 'artVariant' | 'category'>;
  className?: string;
}

export function ProductMedia({ product, className = '' }: ProductMediaProps) {
  const [imgError, setImgError] = useState(false);

  if (product.image && !imgError) {
    return (
      <img
        src={product.image}
        alt={product.name}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${className}`}
      />
    );
  }

  return <ArtisanalProductIllustration variant={product.artVariant} name={product.name} />;
}

function ArtisanalProductIllustration({
  variant,
  name,
}: {
  variant?: Product['artVariant'];
  name: string;
}) {
  if (variant === 'liner') {
    return (
      <div
        role="img"
        aria-label={name}
        className="w-full h-full bg-gradient-to-br from-[#EAF5FC] via-[#F9FAFC] to-[#FCEBF3] flex items-center justify-center p-6"
      >
        <svg viewBox="0 0 280 210" className="w-full h-full max-w-[240px]" fill="none">
          <ellipse cx="140" cy="176" rx="88" ry="12" fill="#DCEAF4" />
          <rect x="46" y="88" width="140" height="22" rx="11" fill="#132033" />
          <rect x="178" y="91" width="42" height="16" rx="4" fill="#38BDF8" />
          <path d="M220 99L244 99" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="64" y="94" width="64" height="3" rx="1.5" fill="#7DD3FC" opacity="0.85" />
          <rect x="66" y="128" width="128" height="20" rx="10" fill="#F472B6" />
          <rect x="184" y="131" width="38" height="14" rx="4" fill="#FBCFE8" />
          <path d="M222 138L246 138" stroke="#DB2777" strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M44 58C78 44 134 70 198 48"
            stroke="#0284C7"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'brushes') {
    return (
      <div
        role="img"
        aria-label={name}
        className="w-full h-full bg-gradient-to-br from-[#FDF0F6] via-[#FFFFFF] to-[#E9F5FC] flex items-center justify-center p-6"
      >
        <svg viewBox="0 0 280 210" className="w-full h-full max-w-[240px]" fill="none">
          <ellipse cx="140" cy="182" rx="92" ry="10" fill="#E8EEF5" />
          <g transform="rotate(-12 105 110)">
            <rect x="86" y="84" width="16" height="92" rx="8" fill="#F472B6" />
            <rect x="85" y="64" width="18" height="24" rx="3" fill="#CBD5E1" />
            <path d="M82 64C80 34 108 34 106 64H82Z" fill="#1E293B" />
          </g>
          <g>
            <rect x="132" y="78" width="16" height="98" rx="8" fill="#38BDF8" />
            <rect x="131" y="56" width="18" height="25" rx="3" fill="#E2E8F0" />
            <path d="M124 56C120 20 160 20 156 56H124Z" fill="#334155" />
          </g>
          <g transform="rotate(11 178 110)">
            <rect x="172" y="92" width="13" height="84" rx="6.5" fill="#F9A8D4" />
            <rect x="171" y="74" width="15" height="20" rx="3" fill="#CBD5E1" />
            <path d="M170 74C170 50 187 50 187 74H170Z" fill="#1E293B" />
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'lip-oil') {
    return (
      <div
        role="img"
        aria-label={name}
        className="w-full h-full bg-gradient-to-br from-[#FCEBF3] via-[#FFF9FB] to-[#EAF5FC] flex items-center justify-center p-6"
      >
        <svg viewBox="0 0 280 210" className="w-full h-full max-w-[240px]" fill="none">
          <ellipse cx="140" cy="176" rx="72" ry="11" fill="#EADCE6" />
          <rect x="106" y="84" width="68" height="86" rx="16" fill="#F9A8D4" fillOpacity="0.45" stroke="#F472B6" strokeWidth="2" />
          <rect x="112" y="102" width="56" height="62" rx="12" fill="#EC4899" fillOpacity="0.82" />
          <rect x="118" y="42" width="44" height="44" rx="10" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
          <rect x="137" y="86" width="6" height="58" rx="3" fill="#FFFFFF" opacity="0.65" />
          <circle cx="152" cy="144" r="6" fill="#FCE7F3" opacity="0.6" />
        </svg>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={name}
      className="w-full h-full bg-gradient-to-br from-[#EAF5FC] via-[#FDF7FA] to-[#FCEBF3] flex items-center justify-center p-6"
    >
      <svg viewBox="0 0 280 210" className="w-full h-full max-w-[240px]" fill="none">
        <ellipse cx="140" cy="178" rx="74" ry="11" fill="#DDEAF3" />
        <rect x="108" y="68" width="64" height="104" rx="18" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
        <rect x="114" y="96" width="52" height="68" rx="12" fill="#FBCFE8" fillOpacity="0.6" />
        <rect x="122" y="38" width="36" height="30" rx="8" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
        <rect x="134" y="47" width="12" height="10" rx="3" fill="#0284C7" />
        <circle cx="90" cy="64" r="4" fill="#7DD3FC" opacity="0.6" />
        <circle cx="80" cy="80" r="2.5" fill="#F472B6" opacity="0.6" />
        <circle cx="192" cy="66" r="3.5" fill="#F472B6" opacity="0.55" />
      </svg>
    </div>
  );
}
