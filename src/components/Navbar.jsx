import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { label: 'Shop', path: '/shop' },
    { label: 'Collections', path: '/collections' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'rgba(245, 243, 238, 1)' : 'rgba(245, 243, 238, 0.9)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(42, 43, 42, 0.1)',
        }}
      >
        <div className="content-max flex items-center justify-between h-[72px] md:h-[72px] section-padding">
          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <span className="block w-5 h-0.5 bg-[var(--charcoal)]" />
            <span className="block w-5 h-0.5 bg-[var(--charcoal)]" />
            <span className="block w-5 h-0.5 bg-[var(--charcoal)]" />
          </button>

          {/* Logo */}
          <Link to="/" className="font-display text-2xl text-[var(--charcoal)] tracking-tight">
            AURA
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className="font-body text-sm font-medium text-[var(--charcoal)] transition-opacity duration-200 hover:opacity-60 relative"
                style={{
                  borderBottom: location.pathname === link.path ? '2px solid var(--honey)' : '2px solid transparent',
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-4">
            <button
              className="relative p-2"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open cart"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 6h15l-1.5 9h-12L6 6z" />
                <circle cx="9" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
                <path d="M6 6L5 3H2" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[var(--charcoal)] text-[var(--ivory)] text-[10px] font-mono font-medium w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100]">
          <div
            className="absolute inset-0 bg-[rgba(42,43,42,0.3)]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            className="absolute left-0 top-0 bottom-0 w-[300px] bg-[var(--ivory)] shadow-[4px_0_24px_rgba(42,43,42,0.1)] flex flex-col p-6"
            style={{
              animation: 'slideInLeft 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="flex items-center justify-between mb-8">
              <Link to="/" className="font-display text-xl text-[var(--charcoal)]">AURA</Link>
              <button onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="flex flex-col gap-4">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="font-display text-2xl text-[var(--charcoal)] flex items-center justify-between group"
                >
                  <span className="transition-transform duration-300 group-hover:translate-x-2">{link.label}</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="opacity-50 group-hover:opacity-100 transition-opacity">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </Link>
              ))}
            </div>
            <div className="mt-auto pt-6 border-t border-[rgba(42,43,42,0.1)]">
              <div className="flex flex-col gap-2">
                <Link to="/contact" className="font-body text-xs text-[rgba(42,43,42,0.5)]">FAQ</Link>
                <Link to="/contact" className="font-body text-xs text-[rgba(42,43,42,0.5)]">Shipping</Link>
                <Link to="/contact" className="font-body text-xs text-[rgba(42,43,42,0.5)]">Returns</Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  );
}
