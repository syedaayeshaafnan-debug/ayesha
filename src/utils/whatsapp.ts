import { CartItem, CustomerDetails, OrderRecord } from '../types/shop';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from '../data/catalog';

export const OWNER_WHATSAPP_NUMBER = '918500806727';
export const OWNER_DISPLAY_PHONE = '+91 85008 06727';

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function calculateTotals(items: CartItem[]) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  return { subtotal, shipping, total };
}

export function generateOrderId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `SCH-${num}`;
}

export function buildOrderWhatsAppData(
  items: CartItem[],
  customer: CustomerDetails,
  orderId: string
): OrderRecord {
  const { subtotal, shipping, total } = calculateTotals(items);

  const itemLines = items
    .map(
      (item, index) =>
        `${index + 1}. *${item.productName}* (${item.shadeName}) × ${item.quantity} — ${formatINR(
          item.price * item.quantity
        )}`
    )
    .join('\n');

  const lines = [
    `*NEW ORDER — AYESHA BEAUTY PRODUCTS*`,
    `Order ID: *${orderId}*`,
    ``,
    `*Items Ordered:*`,
    itemLines,
    ``,
    `Subtotal: ${formatINR(subtotal)}`,
    `Delivery: ${shipping === 0 ? 'FREE' : formatINR(shipping)}`,
    `*Total Payable: ${formatINR(total)}*`,
    `Payment Preference: ${customer.paymentMethod}`,
    ``,
    `*Customer Details:*`,
    `Name: ${customer.fullName.trim()}`,
    `Phone: ${customer.phone.trim()}`,
    `Address: ${customer.address.trim()}, ${customer.city.trim()} - ${customer.pincode.trim()}`,
    ...(customer.notes.trim() ? [`Note: ${customer.notes.trim()}`] : []),
    ``,
    `Please confirm my order from Ayesha Beauty Products.`,
  ];

  const formattedMessage = lines.join('\n');
  const whatsappUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    formattedMessage
  )}`;

  return {
    orderId,
    createdAt: new Date().toISOString(),
    items,
    subtotal,
    shipping,
    total,
    customer,
    whatsappUrl,
    formattedMessage,
  };
}

export function buildSingleProductWhatsAppUrl(
  productName: string,
  shadeName: string,
  price: number,
  quantity: number
): string {
  const total = price * quantity;
  const message = [
    `*QUICK ORDER — AYESHA BEAUTY PRODUCTS*`,
    ``,
    `Product: *${productName}*`,
    `Shade: ${shadeName}`,
    `Quantity: ${quantity}`,
    `Total: *${formatINR(total)}*`,
    ``,
    `Hi Ayesha Beauty Products, I would like to order this item. Please share confirmation and delivery timeline.`,
  ].join('\n');

  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildContactWhatsAppUrl(
  name: string,
  phone: string,
  topic: string,
  messageBody: string
): string {
  const message = [
    `*INQUIRY — AYESHA BEAUTY PRODUCTS*`,
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Topic: ${topic}`,
    ``,
    messageBody.trim(),
  ].join('\n');

  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
