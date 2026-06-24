import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { collections } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

export default function Collections() {
  const gridRef = useRef(null);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.collection-card');
    gsap.from(cards, {
      y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1,
      scrollTrigger: { trigger: gridRef.current, start: 'top 80%' },
    });
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <div className="pt-[72px] min-h-screen">
      {/* Header */}
      <div className="section-padding pt-16 pb-4">
        <div className="content-max">
          <nav className="font-body text-xs text-[rgba(42,43,42,0.5)] mb-4">
            <Link to="/" className="hover:text-[var(--charcoal)]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--charcoal)]">Collections</span>
          </nav>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-[var(--charcoal)]">
            Collections
          </h1>
          <p className="font-body text-lg text-[rgba(42,43,42,0.6)] mt-4 max-w-[600px]">
            Curated selections for every room — find the perfect pieces for your home.
          </p>
        </div>
      </div>

      {/* Collections Grid */}
      <div ref={gridRef} className="section-padding pb-20 md:pb-28">
        <div className="content-max">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map(col => (
              <Link
                key={col.id}
                to="/shop"
                className="collection-card group"
              >
                <div className="aspect-[4/3] rounded-lg overflow-hidden">
                  <img
                    src={col.image}
                    alt={col.name}
                    className="w-full h-full object-cover transition-transform duration-[600ms] group-hover:scale-[1.03]"
                    style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
                    loading="lazy"
                  />
                </div>
                <h3 className="font-display text-xl font-normal text-[var(--charcoal)] mt-4">
                  {col.name}
                </h3>
                <p className="font-body text-sm text-[rgba(42,43,42,0.5)] mt-1">
                  {col.count} products
                </p>
                <span className="font-body text-sm font-medium text-[var(--charcoal)] mt-2 inline-block group-hover:underline underline-offset-4">
                  Explore &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
