export type PageRoute =
  | 'home'
  | 'shop'
  | 'product'
  | 'lookbook'
  | 'about'
  | 'contact';

export type ProductCategory = 'Lips' | 'Face' | 'Eyes' | 'Brushes & Sets';

export interface ShadeVariant {
  id: string;
  name: string;
  hex: string;
  finish: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  volume: string;
  tagline: string;
  description: string;
  ingredients: string;
  howToUse: string;
  image?: string;
  artVariant?: 'liner' | 'brushes' | 'mist' | 'lip-oil';
  featured?: boolean;
  tag?: string;
  shades: ShadeVariant[];
}

export interface CartItem {
  productId: string;
  productName: string;
  category: ProductCategory;
  shadeId: string;
  shadeName: string;
  shadeHex: string;
  price: number;
  quantity: number;
  image?: string;
  artVariant?: Product['artVariant'];
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  paymentMethod: 'Cash on Delivery' | 'UPI on WhatsApp' | 'Card Payment Link';
  notes: string;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  customer: CustomerDetails;
  whatsappUrl: string;
  formattedMessage: string;
}

export interface LookbookLook {
  id: string;
  title: string;
  season: string;
  subtitle: string;
  story: string;
  image?: string;
  accentTone: 'sky' | 'pink';
  productIds: string[];
}
