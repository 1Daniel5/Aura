import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCard from '@/components/ProductCard';
import { products, testimonials, collections } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const categoriesRef = useRef(null);
  const bestSellersRef = useRef(null);
  const testimonialsRef = useRef(null);
  const newsletterRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animations
      gsap.from('.hero-tag', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out', delay: 0.2 });
      gsap.from('.hero-title', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out', delay: 0.35 });
      gsap.from('.hero-sub', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out', delay: 0.5 });
      gsap.from('.hero-ctas', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out', delay: 0.65 });
      gsap.from('.hero-image', { scale: 1.02, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.4 });

      // Categories
      gsap.from('.categories-title', {
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: categoriesRef.current, start: 'top 80%' },
      });
      gsap.from('.category-card', {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: categoriesRef.current, start: 'top 80%' },
      });

      // Best Sellers
      gsap.from('.bestsellers-header', {
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: bestSellersRef.current, start: 'top 80%' },
      });
      gsap.from('.bestseller-card', {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: bestSellersRef.current, start: 'top 80%' },
      });

      // Testimonials
      gsap.from('.testimonials-title', {
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: testimonialsRef.current, start: 'top 75%' },
      });
      gsap.from('.testimonial-card', {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.2,
        scrollTrigger: { trigger: testimonialsRef.current, start: 'top 75%' },
      });

      // Newsletter
      gsap.from('.newsletter-content', {
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: newsletterRef.current, start: 'top 80%' },
      });
    });

    return () => ctx.revert();
  }, []);

  const bestSellers = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-[80vh] flex items-center section-padding pt-[72px]">
        <div className="content-max w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Text */}
            <div className="order-2 md:order-1 text-center md:text-left">
              <span className="hero-tag inline-block font-body text-xs font-semibold uppercase tracking-wider bg-[var(--sky-soft)] text-[var(--charcoal)] px-4 py-1.5 rounded-full mb-6">
                New Collection
              </span>
              <h1 className="hero-title font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[var(--charcoal)] leading-[1.0] tracking-tight">
                Crafted for Everyday
              </h1>
              <p className="hero-sub font-body text-lg md:text-xl text-[rgba(42,43,42,0.6)] mt-6 max-w-[480px] mx-auto md:mx-0 leading-relaxed">
                Premium essentials for the modern home — designed with intention, made to last.
              </p>
              <div className="hero-ctas flex flex-col sm:flex-row items-center gap-4 mt-8 justify-center md:justify-start">
                <Link to="/shop" className="btn-primary">
                  Shop Collection
                </Link>
                <Link
                  to="/about"
                  className="font-body text-sm font-medium text-[var(--charcoal)] hover:underline underline-offset-4 transition-all"
                >
                  Our Story &rarr;
                </Link>
              </div>
            </div>
            {/* Image */}
            <div className="order-1 md:order-2">
              <div className="hero-image rounded-lg overflow-hidden shadow-[0_20px_60px_rgba(42,43,42,0.12)]">
                <img
                  src="/hero-img.jpg"
                  alt="AURA home collection"
                  className="w-full h-[50vh] md:h-[65vh] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section ref={categoriesRef} className="section-padding py-20 md:py-28">
        <div className="content-max">
          <h2 className="categories-title font-display text-3xl md:text-5xl font-light text-[var(--charcoal)] text-center mb-12">
            Shop by Category
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.slice(0, 4).map(cat => (
              <Link
                key={cat.id}
                to="/shop"
                className="category-card group relative aspect-square rounded-lg overflow-hidden"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-[600ms] group-hover:scale-105"
                  style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(42,43,42,0.4)] to-transparent" />
                <span className="absolute bottom-4 left-4 font-body text-lg font-semibold text-[var(--ivory)]" style={{ textShadow: '0 2px 8px rgba(42,43,42,0.3)' }}>
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section ref={bestSellersRef} className="section-padding py-20 md:py-28">
        <div className="content-max">
          <div className="bestsellers-header flex items-center justify-between mb-10">
            <h2 className="font-display text-3xl md:text-5xl font-light text-[var(--charcoal)]">
              Best Sellers
            </h2>
            <Link
              to="/shop"
              className="font-body text-sm font-medium text-[var(--charcoal)] hover:underline underline-offset-4 transition-all"
            >
              View All &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map(product => (
              <div key={product.id} className="bestseller-card">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section ref={testimonialsRef} className="bg-[var(--ivory)] section-padding py-20 md:py-28">
        <div className="content-max">
          <h2 className="testimonials-title font-display text-3xl md:text-5xl font-light text-[var(--charcoal)] text-center mb-12">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Featured testimonial */}
            <div className="testimonial-card lg:row-span-2 flex flex-col justify-center">
              <div className="w-8 h-[3px] bg-[var(--honey)] mb-6" />
              <p className="font-body text-lg md:text-xl text-[var(--charcoal)] italic leading-relaxed">
                "{testimonials[0].quote}"
              </p>
              <p className="font-body text-sm font-semibold text-[var(--charcoal)] mt-6">
                {testimonials[0].author}
              </p>
              <p className="font-body text-sm text-[rgba(42,43,42,0.5)]">
                {testimonials[0].location}
              </p>
            </div>
            {/* Smaller testimonials */}
            {testimonials.slice(1).map(t => (
              <div key={t.id} className="testimonial-card">
                <div className="w-8 h-[3px] bg-[var(--honey)] mb-6" />
                <p className="font-body text-base md:text-lg text-[var(--charcoal)] italic leading-relaxed">
                  "{t.quote}"
                </p>
                <p className="font-body text-sm font-semibold text-[var(--charcoal)] mt-4">
                  {t.author}
                </p>
                <p className="font-body text-sm text-[rgba(42,43,42,0.5)]">
                  {t.location}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section ref={newsletterRef} className="bg-[var(--charcoal)] section-padding py-16 md:py-20">
        <div className="newsletter-content content-max text-center max-w-[600px] mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-light text-[var(--ivory)]">
            Stay in the Loop
          </h2>
          <p className="font-body text-base text-[rgba(254,252,247,0.6)] mt-4 leading-relaxed">
            New drops, studio stories, and early access — delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 mt-8" onSubmit={e => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-[rgba(254,252,247,0.15)] text-[var(--ivory)] placeholder-[rgba(254,252,247,0.4)] rounded-full px-6 py-3.5 font-body text-sm border-none outline-none focus:ring-2 focus:ring-[var(--honey)]"
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
