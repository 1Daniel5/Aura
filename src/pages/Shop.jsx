import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function Shop() {
  const [sortBy, setSortBy] = useState('featured');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Living', 'Kitchen', 'Dining', 'Bath', 'Decor'];

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0;
  });

  return (
    <div className="pt-[72px] min-h-screen">
      {/* Header */}
      <div className="section-padding pt-16 pb-8">
        <div className="content-max">
          <nav className="font-body text-xs text-[rgba(42,43,42,0.5)] mb-4">
            <span className="hover:text-[var(--charcoal)] cursor-pointer"><a href="/">Home</a></span>
            <span className="mx-2">/</span>
            <span className="text-[var(--charcoal)]">Shop</span>
          </nav>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-[var(--charcoal)]">
            All Products
          </h1>

          {/* Filter bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-8">
            <p className="font-body text-sm text-[rgba(42,43,42,0.5)]">
              Showing {sorted.length} products
            </p>
            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="font-body text-sm bg-transparent border border-[rgba(42,43,42,0.15)] rounded-full px-4 py-2 text-[var(--charcoal)] outline-none focus:border-[var(--honey)]"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2 mt-6">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="font-body text-sm px-4 py-2 rounded-full transition-all duration-200"
                style={{
                  backgroundColor: activeCategory === cat ? 'var(--charcoal)' : 'transparent',
                  color: activeCategory === cat ? 'var(--ivory)' : 'var(--charcoal)',
                  border: activeCategory === cat ? '1px solid var(--charcoal)' : '1px solid rgba(42,43,42,0.15)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="section-padding pb-20 md:pb-28">
        <div className="content-max">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sorted.map((product, i) => (
              <div
                key={product.id}
                style={{
                  animation: `fadeInUp 0.6s ease ${i * 0.08}s both`,
                }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {sorted.length === 0 && (
            <div className="text-center py-20">
              <p className="font-body text-lg text-[rgba(42,43,42,0.5)]">No products found in this category.</p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
