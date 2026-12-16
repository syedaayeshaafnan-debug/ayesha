import { useState } from 'react';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { OrderRecord } from '../types/shop';
import {
  buildContactWhatsAppUrl,
  formatINR,
  OWNER_DISPLAY_PHONE,
} from '../utils/whatsapp';

interface ContactPageProps {
  recentOrders: OrderRecord[];
}

export function ContactPage({ recentOrders }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Shade Matching Consultation');
  const [messageBody, setMessageBody] = useState('');
  const [showError, setShowError] = useState(false);

  const isReady = name.trim().length >= 2 && messageBody.trim().length >= 5;
  const whatsappUrl = buildContactWhatsAppUrl(name, phone, topic, messageBody);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="border-b border-[#E3EDF5] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
          Direct Boutique Desk
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#132033]">
          Contact & WhatsApp Concierge
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#526277] max-w-2xl">
          Have a question about foundation undertones, bridal gift hampers, or an existing
          order? Send a message straight to our owner on WhatsApp.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Direct WhatsApp Inquiry Form */}
        <div className="lg:col-span-7 rounded-2xl border border-[#E3EDF5] bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-[#132033]">
            Message Ayesha Beauty Products
          </h2>
          <p className="mt-1.5 text-sm text-[#64748B]">
            Your note opens directly in WhatsApp with {OWNER_DISPLAY_PHONE}.
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nadia Farooq"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE7F2] text-sm text-[#132033] focus:outline-none focus:border-[#0284C7]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Your WhatsApp Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9876543210"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE7F2] text-sm text-[#132033] tabular-nums focus:outline-none focus:border-[#0284C7]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block text-xs font-semibold text-[#334155] mb-1.5"
              >
                Inquiry Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE7F2] bg-white text-sm text-[#132033] focus:outline-none focus:border-[#0284C7]"
              >
                <option>Shade Matching Consultation</option>
                <option>Order Status & Tracking</option>
                <option>Bridal & Bulk Gift Orders</option>
                <option>Product Ingredients & Care</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-[#334155] mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={messageBody}
                onChange={(e) => setMessageBody(e.target.value)}
                placeholder="Tell us your skin tone, preferred finish, or order ID..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#DCE7F2] text-sm text-[#132033] focus:outline-none focus:border-[#0284C7]"
              />
              {showError && !isReady && (
                <p className="mt-1.5 text-xs text-[#BE123C]">
                  Please enter your name and a brief message before opening WhatsApp.
                </p>
              )}
            </div>

            {isReady ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#DB2777] hover:bg-[#BE185D] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send via WhatsApp</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setShowError(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send via WhatsApp</span>
              </button>
            )}
          </form>
        </div>

        {/* Right: Studio Details + Recent Orders */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl bg-[#F5FAFE] border border-[#DCEBF7] p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold text-[#132033]">
              Boutique Information
            </h2>

            <div className="space-y-3 text-sm text-[#475569]">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#132033]">Owner WhatsApp & Order Desk</p>
                  <p className="tabular-nums">{OWNER_DISPLAY_PHONE}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#132033]">Concierge Hours</p>
                  <p>Monday – Saturday, 10:00 AM – 8:00 PM IST</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#DB2777] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#132033]">Studio Dispatch</p>
                  <p>Ayesha Beauty Products · Pan-India Express Delivery</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E3EDF5] bg-white p-6">
            <h2 className="font-display text-xl font-semibold text-[#132033]">
              Your Recent WhatsApp Orders
            </h2>

            {recentOrders.length === 0 ? (
              <p className="mt-3 text-sm text-[#64748B]">
                Orders placed from your shopping bag will appear here so you can review receipts
                or re-open your WhatsApp chat anytime.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {recentOrders.slice(0, 4).map((order) => (
                  <li
                    key={order.orderId}
                    className="p-3.5 rounded-xl bg-[#FDF7FA] border border-[#F6DCE8] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#132033] tabular-nums">
                        {order.orderId} · {formatINR(order.total)}
                      </p>
                      <p className="mt-0.5 text-xs text-[#64748B] truncate">
                        {order.items.length} item(s) · {order.customer.paymentMethod}
                      </p>
                    </div>
                    <a
                      href={order.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#DB2777] hover:text-[#BE185D] whitespace-nowrap shrink-0"
                    >
                      Open Chat
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
