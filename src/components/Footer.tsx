import { MessageCircle } from 'lucide-react';
import { PageRoute } from '../types/shop';
import { OWNER_DISPLAY_PHONE, OWNER_WHATSAPP_NUMBER } from '../utils/whatsapp';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const directChatUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Ayesha Beauty Products, I would like assistance choosing makeup products.'
  )}`;

  return (
    <footer className="border-t border-[#E3EDF5] bg-[#F6FAFD] text-[#475569]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <p className="font-display text-xl font-semibold text-[#132033]">
            Ayesha Beauty Products
          </p>
          <p className="mt-3 text-sm leading-relaxed max-w-md text-[#526277]">
            Curated beauty and complexion essentials crafted around breathable luminosity,
            velvet pigments, and personal WhatsApp concierge ordering.
          </p>
          <a
            href={directChatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#DB2777] hover:text-[#BE185D] transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp Order Desk: {OWNER_DISPLAY_PHONE}</span>
          </a>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#132033]">
            Explore
          </p>
          <ul className="mt-3 space-y-2.5 text-sm">
            <li>
              <a
                href="#shop"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('shop');
                }}
                className="hover:text-[#0284C7] transition-colors"
              >
                Shop All Makeup
              </a>
            </li>
            <li>
              <a
                href="#lookbook"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('lookbook');
                }}
                className="hover:text-[#0284C7] transition-colors"
              >
                Editorial Lookbook
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="hover:text-[#0284C7] transition-colors"
              >
                Our Story
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="hover:text-[#0284C7] transition-colors"
              >
                Contact & Shade Help
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#132033]">
            Ordering & Care
          </p>
          <ul className="mt-3 space-y-2.5 text-sm text-[#526277]">
            <li>Free delivery over ₹1,499</li>
            <li>Cash on Delivery & UPI supported</li>
            <li>Direct owner confirmation on WhatsApp</li>
            <li>Mon – Sat, 10:00 AM – 8:00 PM IST</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#E3EDF5] py-5 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
          <span>© 2026 Ayesha Beauty Products. All rights reserved.</span>
          <span>Cruelty-Free · Dermatology Tested · Direct Boutique Orders</span>
        </div>
      </div>
    </footer>
  );
}
