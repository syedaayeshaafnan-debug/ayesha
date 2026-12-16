import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, CustomerDetails, OrderRecord } from '../types/shop';
import { FREE_SHIPPING_THRESHOLD } from '../data/catalog';
import {
  buildOrderWhatsAppData,
  calculateTotals,
  formatINR,
  generateOrderId,
  OWNER_DISPLAY_PHONE,
} from '../utils/whatsapp';
import { ProductMedia } from './ProductArtwork';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, shadeId: string, delta: number) => void;
  onRemoveItem: (productId: string, shadeId: string) => void;
  onClearBag: () => void;
  onSaveOrder: (order: OrderRecord) => void;
  onBrowseShop: () => void;
}

const INITIAL_CUSTOMER: CustomerDetails = {
  fullName: '',
  phone: '',
  address: '',
  city: '',
  pincode: '',
  paymentMethod: 'Cash on Delivery',
  notes: '',
};

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  onSaveOrder,
  onBrowseShop,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customer, setCustomer] = useState<CustomerDetails>(INITIAL_CUSTOMER);
  const [showErrors, setShowErrors] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [copied, setCopied] = useState(false);
  const [draftOrderId, setDraftOrderId] = useState<string>(() => generateOrderId());

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length > 0 && step === 'confirmed') {
      setStep('bag');
      setConfirmedOrder(null);
    }
  }, [items.length, step]);

  const { subtotal, shipping, total } = useMemo(() => calculateTotals(items), [items]);
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const fieldErrors = useMemo(() => {
    const errors: Partial<Record<keyof CustomerDetails, string>> = {};
    if (customer.fullName.trim().length < 2) errors.fullName = 'Please enter your full name.';
    if (!/^\d{10}$/.test(customer.phone.replace(/\D/g, '').slice(-10))) {
      errors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (customer.address.trim().length < 6) {
      errors.address = 'Please enter your house/street address.';
    }
    if (customer.city.trim().length < 2) errors.city = 'Enter your city.';
    if (!/^\d{6}$/.test(customer.pincode.trim())) {
      errors.pincode = 'Enter a 6-digit PIN code.';
    }
    return errors;
  }, [customer]);

  const isFormValid = Object.keys(fieldErrors).length === 0;

  const preparedOrder = useMemo(
    () => buildOrderWhatsAppData(items, customer, draftOrderId),
    [items, customer, draftOrderId]
  );

  const handleConfirmWhatsAppOrder = () => {
    if (!isFormValid || items.length === 0) {
      setShowErrors(true);
      return;
    }
    onSaveOrder(preparedOrder);
    setConfirmedOrder(preparedOrder);
    onClearBag();
    setStep('confirmed');
    setShowErrors(false);
    setDraftOrderId(generateOrderId());
  };

  const handleCopySummary = async () => {
    if (!confirmedOrder) return;
    try {
      await navigator.clipboard.writeText(confirmedOrder.formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and WhatsApp Checkout"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#132033]/35 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-[#E3EDF5]">
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E3EDF5] flex items-center justify-between gap-4 bg-[#FCFDFF]">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  setShowErrors(false);
                }}
                aria-label="Back to shopping bag"
                className="p-1.5 rounded-lg text-[#475569] hover:text-[#132033] hover:bg-[#EEF7FC] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-semibold text-[#132033]">
              {step === 'bag' && `Your Bag (${items.reduce((s, i) => s + i.quantity, 0)})`}
              {step === 'checkout' && 'WhatsApp Order Details'}
              {step === 'confirmed' && 'Order Sent to WhatsApp'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#475569] hover:text-[#132033] hover:bg-[#F1F6FA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="space-y-5">
              <div className="rounded-xl bg-[#EEF7FC] border border-[#BAE6FD] p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#132033]">
                      Order {confirmedOrder.orderId} Prepared
                    </p>
                    <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                      Your order details have been formatted for Ayesha Beauty Products (
                      {OWNER_DISPLAY_PHONE}). Send the pre-filled WhatsApp message to finalize
                      confirmation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-[#E3EDF5] rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#64748B]">
                  <span>Recipient</span>
                  <span className="font-medium text-[#132033]">
                    {confirmedOrder.customer.fullName}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#64748B]">
                  <span>Payment</span>
                  <span className="font-medium text-[#132033]">
                    {confirmedOrder.customer.paymentMethod}
                  </span>
                </div>
                <div className="border-t border-[#F0F5FA] pt-3 space-y-2">
                  {confirmedOrder.items.map((item) => (
                    <div
                      key={`${item.productId}-${item.shadeId}`}
                      className="flex items-center justify-between text-xs text-[#334155]"
                    >
                      <span className="truncate pr-2">
                        {item.productName} ({item.shadeName}) × {item.quantity}
                      </span>
                      <span className="font-medium tabular-nums shrink-0">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#F0F5FA] pt-3 flex items-center justify-between text-sm font-semibold text-[#132033]">
                  <span>Total Payable</span>
                  <span className="tabular-nums">{formatINR(confirmedOrder.total)}</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={confirmedOrder.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#DB2777] hover:bg-[#BE185D] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Open WhatsApp Order Chat</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#DCE7F2] text-[#334155] hover:bg-[#F5F9FD] text-xs font-semibold transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                      <span>Order Text Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Order Summary</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep('bag');
                    onClose();
                    onBrowseShop();
                  }}
                  className="w-full py-2.5 text-xs font-medium text-[#0284C7] hover:text-[#0369A1] transition-colors cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#EEF7FC] text-[#0284C7] flex items-center justify-center">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="mt-4 font-display text-lg font-semibold text-[#132033]">
                Your shopping bag is empty
              </p>
              <p className="mt-1.5 text-sm text-[#64748B] max-w-xs">
                Explore lipsticks, luminous cushions, and blush palettes curated for effortless
                radiance.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseShop();
                }}
                className="mt-6 px-5 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Explore Makeup Shop
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-5">
              {/* Free shipping meter */}
              <div className="rounded-xl bg-[#F5FAFE] border border-[#DCEBF7] p-3.5">
                <p className="text-xs font-medium text-[#334155]">
                  {amountToFreeShipping === 0
                    ? 'Complimentary express delivery unlocked.'
                    : `Add ${formatINR(amountToFreeShipping)} more for complimentary delivery.`}
                </p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-[#DCEBF7] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#EC4899] transition-all duration-300"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-[#EEF4FA]">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.shadeId}`}
                    className="py-4 flex gap-4 items-start"
                  >
                    <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#F3F8FC] border border-[#E3EDF5] shrink-0">
                      <ProductMedia
                        product={{
                          name: item.productName,
                          image: item.image,
                          artVariant: item.artVariant,
                          category: item.category,
                        }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#132033] leading-snug">
                          {item.productName}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId, item.shadeId)}
                          aria-label={`Remove ${item.productName}`}
                          className="p-1 text-[#94A3B8] hover:text-[#DB2777] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-1 flex items-center gap-1.5 text-xs text-[#64748B]">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-[#CBD5E1] shrink-0"
                          style={{ backgroundColor: item.shadeHex }}
                        />
                        <span className="truncate">{item.shadeName}</span>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#DCE7F2] rounded-lg">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.productId, item.shadeId, -1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#475569] hover:text-[#132033] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums text-[#132033]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.productId, item.shadeId, 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#475569] hover:text-[#132033] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold tabular-nums text-[#132033]">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            /* Checkout Form Step */
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-4"
              noValidate
            >
              <div className="rounded-xl bg-[#FDF2F7] border border-[#FBCFE8] p-3.5 text-xs text-[#831843]">
                Orders go directly to Ayesha Beauty Products owner on WhatsApp (
                <span className="font-semibold tabular-nums">{OWNER_DISPLAY_PHONE}</span>) for fast
                personal confirmation.
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  placeholder="Ayesha Khan"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE7F2] text-sm text-[#132033] focus:outline-none focus:border-[#0284C7]"
                />
                {showErrors && fieldErrors.fullName && (
                  <p className="mt-1 text-xs text-[#BE123C]">{fieldErrors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  WhatsApp / Mobile Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  placeholder="9876543210"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE7F2] text-sm text-[#132033] tabular-nums focus:outline-none focus:border-[#0284C7]"
                />
                {showErrors && fieldErrors.phone && (
                  <p className="mt-1 text-xs text-[#BE123C]">{fieldErrors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Delivery Address
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  placeholder="House No, Street, Landmark"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE7F2] text-sm text-[#132033] focus:outline-none focus:border-[#0284C7]"
                />
                {showErrors && fieldErrors.address && (
                  <p className="mt-1 text-xs text-[#BE123C]">{fieldErrors.address}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-xs font-semibold text-[#334155] mb-1.5"
                  >
                    City
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    placeholder="Hyderabad"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE7F2] text-sm text-[#132033] focus:outline-none focus:border-[#0284C7]"
                  />
                  {showErrors && fieldErrors.city && (
                    <p className="mt-1 text-xs text-[#BE123C]">{fieldErrors.city}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-pin"
                    className="block text-xs font-semibold text-[#334155] mb-1.5"
                  >
                    PIN Code
                  </label>
                  <input
                    id="checkout-pin"
                    type="text"
                    maxLength={6}
                    value={customer.pincode}
                    onChange={(e) => setCustomer({ ...customer, pincode: e.target.value })}
                    placeholder="500001"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE7F2] text-sm text-[#132033] tabular-nums focus:outline-none focus:border-[#0284C7]"
                  />
                  {showErrors && fieldErrors.pincode && (
                    <p className="mt-1 text-xs text-[#BE123C]">{fieldErrors.pincode}</p>
                  )}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#334155] mb-1.5">
                  Payment Preference
                </span>
                <div className="grid grid-cols-1 gap-2">
                  {(
                    ['Cash on Delivery', 'UPI on WhatsApp', 'Card Payment Link'] as const
                  ).map((method) => {
                    const active = customer.paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setCustomer({ ...customer, paymentMethod: method })}
                        className={`px-3.5 py-2.5 rounded-lg border text-left text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[#0284C7] bg-[#EEF7FC] text-[#0369A1]'
                            : 'border-[#DCE7F2] text-[#475569] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-notes"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Gift / Shade Note (Optional)
                </label>
                <input
                  id="checkout-notes"
                  type="text"
                  value={customer.notes}
                  onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                  placeholder="Gift wrap or preferred delivery window"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE7F2] text-sm text-[#132033] focus:outline-none focus:border-[#0284C7]"
                />
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-[#E3EDF5] bg-[#FCFDFF] px-6 py-4 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#526277]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#526277]">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {shipping === 0 ? 'Free' : formatINR(shipping)}
                </span>
              </div>
              <div className="flex justify-between font-semibold text-[#132033] pt-1.5 border-t border-[#EEF4FA]">
                <span>Total</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#DB2777] hover:bg-[#BE185D] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Proceed to WhatsApp Order</span>
              </button>
            ) : isFormValid ? (
              <a
                href={preparedOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleConfirmWhatsAppOrder}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#DB2777] hover:bg-[#BE185D] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Order on WhatsApp</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setShowErrors(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Order on WhatsApp</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
