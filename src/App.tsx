import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LookbookPage } from './pages/LookbookPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';
import { CartItem, OrderRecord, PageRoute, Product, ShadeVariant } from './types/shop';

const BAG_STORAGE_KEY = 'sania_clothings_hub_bag_v1';
const ORDERS_STORAGE_KEY = 'sania_clothings_hub_orders_v1';

function parseHashRoute(): { page: PageRoute; productId: string } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === 'home') return { page: 'home', productId: 'velvet-rose-lipstick' };
  if (raw === 'shop') return { page: 'shop', productId: 'velvet-rose-lipstick' };
  if (raw === 'lookbook') return { page: 'lookbook', productId: 'velvet-rose-lipstick' };
  if (raw === 'about') return { page: 'about', productId: 'velvet-rose-lipstick' };
  if (raw === 'contact') return { page: 'contact', productId: 'velvet-rose-lipstick' };
  if (raw.startsWith('product/')) {
    return { page: 'product', productId: raw.slice('product/'.length) };
  }
  return { page: 'home', productId: 'velvet-rose-lipstick' };
}

export default function App() {
  const initial = useMemo(() => parseHashRoute(), []);
  const [activePage, setActivePage] = useState<PageRoute>(initial.page);
  const [selectedProductId, setSelectedProductId] = useState<string>(initial.productId);
  const [isBagOpen, setIsBagOpen] = useState(false);

  const [bagItems, setBagItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [recentOrders, setRecentOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(recentOrders));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentOrders]);

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHashRoute();
      setActivePage(parsed.page);
      setSelectedProductId(parsed.productId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageRoute) => {
    setActivePage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductDetail = (productId: string) => {
    setSelectedProductId(productId);
    setActivePage('product');
    window.location.hash = `product/${productId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToBag = (product: Product, shade: ShadeVariant, quantity = 1) => {
    setBagItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.shadeId === shade.id
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          productName: product.name,
          category: product.category,
          shadeId: shade.id,
          shadeName: shade.name,
          shadeHex: shade.hex,
          price: product.price,
          quantity,
          image: product.image,
          artVariant: product.artVariant,
        },
      ];
    });
  };

  const addMultipleToBag = (entries: { product: Product; shade: ShadeVariant }[]) => {
    entries.forEach(({ product, shade }) => addToBag(product, shade, 1));
    setIsBagOpen(true);
  };

  const updateBagQuantity = (productId: string, shadeId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.shadeId === shadeId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromBag = (productId: string, shadeId: string) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.shadeId === shadeId))
    );
  };

  const clearBag = () => setBagItems([]);

  const saveOrder = (order: OrderRecord) => {
    setRecentOrders((prev) => [order, ...prev].slice(0, 10));
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFDFF] text-[#132033]">
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        bagCount={totalBagCount}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onSelectProduct={openProductDetail}
            onAddToBag={(product, shade) => addToBag(product, shade, 1)}
          />
        )}

        {activePage === 'shop' && (
          <ShopPage
            onSelectProduct={openProductDetail}
            onAddToBag={(product, shade) => addToBag(product, shade, 1)}
          />
        )}

        {activePage === 'product' && (
          <ProductDetailPage
            key={selectedProductId}
            productId={selectedProductId}
            onBackToShop={() => navigateTo('shop')}
            onSelectProduct={openProductDetail}
            onAddToBag={addToBag}
          />
        )}

        {activePage === 'lookbook' && (
          <LookbookPage
            onSelectProduct={openProductDetail}
            onAddMultipleToBag={addMultipleToBag}
          />
        )}

        {activePage === 'about' && <AboutPage onNavigate={navigateTo} />}

        {activePage === 'contact' && <ContactPage recentOrders={recentOrders} />}
      </main>

      <Footer onNavigate={navigateTo} />

      <CartDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        onUpdateQuantity={updateBagQuantity}
        onRemoveItem={removeFromBag}
        onClearBag={clearBag}
        onSaveOrder={saveOrder}
        onBrowseShop={() => navigateTo('shop')}
      />
    </div>
  );
}
