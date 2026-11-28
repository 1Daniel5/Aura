import { Link } from 'react-router-dom';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    if (!footerRef.current) return;
    const cols = footerRef.current.querySelectorAll('.footer-col');
    gsap.from(cols, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: footerRef.current,
        start: 'top 85%',
      },
    });
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const linkGroups = [
    {
      title: 'Shop',
      links: [
        { label: 'Shop All', path: '/shop' },
        { label: 'Collections', path: '/collections' },
        { label: 'New Arrivals', path: '/shop' },
        { label: 'Best Sellers', path: '/shop' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', path: '/about' },
        { label: 'Contact', path: '/contact' },
        { label: 'Journal', path: '/about' },
        { label: 'Careers', path: '/about' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'FAQ', path: '/contact' },
        { label: 'Shipping', path: '/contact' },
        { label: 'Returns', path: '/contact' },
        { label: 'Privacy Policy', path: '/contact' },
      ],
    },
  ];

  return (
    <footer ref={footerRef} className="bg-[var(--charcoal)] text-[var(--ivory)]">
      <div className="content-max section-padding py-16 md:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="footer-col">
            <Link to="/" className="font-display text-3xl">AURA</Link>
            <p className="font-body text-sm text-[rgba(254,252,247,0.5)] mt-3 leading-relaxed">
              Premium essentials for the modern home.
            </p>
          </div>

          {/* Link groups */}
          {linkGroups.map(group => (
            <div key={group.title} className="footer-col">
              <h3 className="font-body text-sm font-semibold mb-4">{group.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {group.links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="font-body text-sm text-[rgba(254,252,247,0.7)] hover:text-[var(--ivory)] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-[rgba(254,252,247,0.15)] my-10" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-[rgba(254,252,247,0.4)]">
            &copy; 2025 Daniel.Dev. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/daniel-agono-05851a439"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(254,252,247,0.25)] transition-colors hover:border-[var(--ivory)]"
            >
              <img src="/linkedin.svg" alt="" className="h-[18px] w-[18px]" />
            </a>
            <a
              href="https://www.upwork.com/freelancers/~0120b22cb036cd839c?mp_source=share"
              target="_blank"
              rel="noreferrer"
              aria-label="Upwork"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(254,252,247,0.25)] transition-colors hover:border-[var(--ivory)]"
            >
              <img src="/upwork.svg" alt="" className="h-[18px] w-[18px]" />
            </a>
            <a
              href="https://github.com/1Daniel5"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(254,252,247,0.25)] transition-colors hover:border-[var(--ivory)]"
            >
              <img src="/github.svg" alt="" className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
