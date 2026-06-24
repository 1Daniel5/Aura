import { useState, useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import ProductCard from '@/components/ProductCard';
import gsap from 'gsap';

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [mainImage, setMainImage] = useState(0);
  const pageRef = useRef(null);

  const product = products.find(p => p.id === Number(id));
  const related = products.filter(p => p.id !== Number(id) && p.category === product?.category).slice(0, 4);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (pageRef.current) {
      gsap.from(pageRef.current.querySelector('.product-section'), {
        opacity: 0, y: 20, duration: 0.6, ease: 'power3.out',
      });
    }
  }, [id]);

  if (!product) {
    return (
      <div className="pt-[72px] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl text-[var(--charcoal)]">Product not found</h1>
          <Link to="/shop" className="btn-primary mt-4 inline-block">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const thumbnails = [product.image, product.image, product.image, product.image];

  return (
    <div ref={pageRef} className="pt-[72px] min-h-screen">
      {/* Product Section */}
      <div className="product-section section-padding pt-12 pb-16">
        <div className="content-max">
          {/* Breadcrumb */}
          <nav className="font-body text-xs text-[rgba(42,43,42,0.5)] mb-8">
            <Link to="/" className="hover:text-[var(--charcoal)]">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/shop" className="hover:text-[var(--charcoal)]">Shop</Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--charcoal)]">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Image Gallery */}
            <div>
              <div className="aspect-[3/4] rounded-lg overflow-hidden">
                <img
                  src={thumbnails[mainImage]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <div className="flex gap-3 mt-4">
                {thumbnails.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setMainImage(i)}
                    className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0"
                    style={{
                      border: mainImage === i ? '2px solid var(--honey)' : '2px solid transparent',
                    }}
                  >
                    <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-normal text-[var(--charcoal)]">
                {product.name}
              </h1>
              <p className="font-mono text-xl text-[var(--charcoal)] mt-3">
                ${product.price.toFixed(2)}
              </p>
              <p className="font-body text-base text-[rgba(42,43,42,0.7)] mt-6 leading-relaxed">
                {product.description}
              </p>

              <div className="border-t border-[rgba(42,43,42,0.15)] my-8" />

              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="font-body text-sm font-medium text-[var(--charcoal)]">Quantity</span>
                <div className="flex items-center border border-[rgba(42,43,42,0.2)] rounded-full">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center text-lg hover:bg-[rgba(42,43,42,0.05)] rounded-l-full transition-colors"
                  >
                    −
                  </button>
                  <span className="w-10 text-center font-mono text-sm">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center text-lg hover:bg-[rgba(42,43,42,0.05)] rounded-r-full transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={() => {
                  for (let i = 0; i < quantity; i++) addItem(product.id);
                }}
                className="btn-primary w-full mt-8 text-center"
              >
                Add to Cart
              </button>
              <button className="btn-secondary w-full mt-3 text-center">
                Buy Now
              </button>

              {/* Trust Badges */}
              <div className="flex items-center justify-center gap-6 mt-8">
                {[
                  { icon: '🚚', text: 'Free Shipping' },
                  { icon: '↩', text: '30-Day Returns' },
                  { icon: '🔒', text: 'Secure Checkout' },
                ].map(badge => (
                  <div key={badge.text} className="flex flex-col items-center gap-1">
                    <span className="text-lg">{badge.icon}</span>
                    <span className="font-body text-[11px] text-[rgba(42,43,42,0.5)] text-center">{badge.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="bg-[var(--ivory)] section-padding py-16">
        <div className="content-max">
          {/* Tab buttons */}
          <div className="flex gap-6 border-b border-[rgba(42,43,42,0.1)]">
            {['description', 'shipping', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="font-body text-sm font-medium pb-3 capitalize transition-colors relative"
                style={{
                  color: activeTab === tab ? 'var(--charcoal)' : 'rgba(42,43,42,0.4)',
                }}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--honey)]" />
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="mt-8">
            {activeTab === 'description' && (
              <div>
                <p className="font-body text-base text-[rgba(42,43,42,0.8)] leading-relaxed">
                  {product.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 font-body text-sm text-[rgba(42,43,42,0.7)]">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--sage-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {activeTab === 'shipping' && (
              <div className="space-y-4">
                <p className="font-body text-base text-[rgba(42,43,42,0.8)]">
                  Free shipping on orders over $75. Standard delivery 5–7 business days.
                </p>
                <p className="font-body text-base text-[rgba(42,43,42,0.8)]">
                  30-day hassle-free returns. Items must be unused and in original packaging.
                </p>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="border-b border-[rgba(42,43,42,0.08)] pb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-body text-sm font-semibold text-[var(--charcoal)]">Sarah M.</span>
                    <span className="text-[var(--honey)]">★★★★★</span>
                  </div>
                  <p className="font-body text-sm text-[rgba(42,43,42,0.7)]">
                    Absolutely love this piece. The quality is exceptional and it fits perfectly in our home.
                  </p>
                </div>
                <div className="pb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-body text-sm font-semibold text-[var(--charcoal)]">David K.</span>
                    <span className="text-[var(--honey)]">★★★★★</span>
                  </div>
                  <p className="font-body text-sm text-[rgba(42,43,42,0.7)]">
                    Worth every penny. You can tell it's made with care and attention to detail.
                  </p>
                </div>
                <button className="font-body text-sm font-medium text-[var(--charcoal)] underline underline-offset-4 hover:text-[var(--honey)] transition-colors">
                  Write a Review
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="section-padding py-16 md:py-24">
          <div className="content-max">
            <h2 className="font-display text-3xl md:text-4xl font-light text-[var(--charcoal)] text-center mb-10">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
