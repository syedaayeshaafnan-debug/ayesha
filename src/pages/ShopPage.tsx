import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { Product, ProductCategory, ShadeVariant } from '../types/shop';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  onSelectProduct: (productId: string) => void;
  onAddToBag: (product: Product, shade: ShadeVariant) => void;
}

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Lips',
  'Face',
  'Eyes',
  'Brushes & Sets',
];

export function ShopPage({ onSelectProduct, onAddToBag }: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCat =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.tagline.toLowerCase().includes(query) ||
        product.shades.some((s) => s.name.toLowerCase().includes(query));
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Page Title */}
      <div className="border-b border-[#E3EDF5] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
          Full Beauty Catalog
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#132033]">
          Shop All Makeup
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#526277] max-w-2xl">
          Select your preferred shade directly on any card, add items to your bag, and send your
          complete order straight to Ayesha Beauty Products on WhatsApp.
        </p>
      </div>

      {/* Category Tabs, Search & Sort Controls */}
      <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Makeup categories"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFF6FB] rounded-lg w-fit"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#DB2777] shadow-sm'
                    : 'text-[#475569] hover:text-[#132033]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lipsticks, cushions, shades..."
              aria-label="Search makeup products"
              className="w-full sm:w-64 pl-9 pr-3.5 py-2 rounded-lg border border-[#DCE7F2] bg-white text-sm text-[#132033] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0284C7]"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
            }
            aria-label="Sort products"
            className="px-3.5 py-2 rounded-lg border border-[#DCE7F2] bg-white text-sm text-[#132033] focus:outline-none focus:border-[#0284C7] cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#E3EDF5] bg-[#F6FAFD] p-12 text-center">
          <p className="font-display text-xl font-semibold text-[#132033]">
            No matching products found
          </p>
          <p className="mt-2 text-sm text-[#64748B]">
            Try clearing your search filter or switching to All categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-5 px-4 py-2 rounded-lg bg-[#0284C7] text-white text-xs font-semibold hover:bg-[#0369A1] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onAddToBag={onAddToBag}
            />
          ))}
        </div>
      )}
    </div>
  );
}
