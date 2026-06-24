import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const storyRef = useRef(null);
  const valuesRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-image', {
        scale: 1.03, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: storyRef.current, start: 'top 80%' },
      });
      gsap.from('.about-text > *', {
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15,
        scrollTrigger: { trigger: storyRef.current, start: 'top 75%' },
      });
      gsap.from('.value-card', {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15,
        scrollTrigger: { trigger: valuesRef.current, start: 'top 75%' },
      });
    });
    return () => ctx.revert();
  }, []);

  const values = [
    {
      title: 'Sustainable Sourcing',
      description: 'We partner with artisans and suppliers who share our commitment to ethical practices and environmental responsibility.',
    },
    {
      title: 'Timeless Design',
      description: 'Our products are designed to outlast trends. We believe in creating pieces that grow more beautiful with age.',
    },
    {
      title: 'Craftsmanship',
      description: 'Every item is made with care and precision, using techniques passed down through generations of makers.',
    },
  ];

  return (
    <div className="pt-[72px] min-h-screen">
      {/* Hero */}
      <div className="section-padding pt-16 pb-12">
        <div className="content-max text-center max-w-[800px] mx-auto">
          <span className="font-body text-xs font-semibold uppercase tracking-wider text-[var(--honey)]">
            Our Story
          </span>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-[var(--charcoal)] mt-4 leading-[1.0]">
            Made with Intention
          </h1>
        </div>
      </div>

      {/* Story Section */}
      <section ref={storyRef} className="section-padding pb-20 md:pb-28">
        <div className="content-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="about-image">
              <img
                src="/about-artisan.jpg"
                alt="Artisan crafting pottery"
                className="w-full h-[400px] lg:h-[550px] object-cover rounded-lg"
              />
            </div>
            <div className="about-text lg:-ml-8 relative z-10">
              <div className="bg-[var(--canvas-sage)] lg:bg-transparent lg:p-0 p-6 rounded-lg">
                <p className="font-body text-base md:text-lg text-[rgba(42,43,42,0.8)] leading-[1.8]">
                  AURA was founded on a simple belief: the objects we live with should be as considered as the lives we lead. Every piece in our collection is designed in-house and crafted by artisans who share our commitment to quality, sustainability, and timeless design.
                </p>
                <p className="font-body text-base md:text-lg text-[rgba(42,43,42,0.8)] leading-[1.8] mt-6">
                  We source materials responsibly — European linen, FSC-certified oak, lead-free stoneware — and partner with workshops that honor traditional techniques while embracing modern precision. The result is a collection of essentials that feel personal, purposeful, and built to last.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="bg-[var(--ivory)] section-padding py-20 md:py-28">
        <div className="content-max">
          <h2 className="font-display text-3xl md:text-5xl font-light text-[var(--charcoal)] text-center mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, i) => (
              <div key={i} className="value-card text-center md:text-left">
                <div className="w-12 h-12 rounded-full bg-[rgba(255,176,28,0.15)] flex items-center justify-center mx-auto md:mx-0 mb-5">
                  <span className="text-xl text-[var(--honey)]">
                    {i === 0 ? '🌿' : i === 1 ? '✦' : '🜂'}
                  </span>
                </div>
                <h3 className="font-display text-xl font-normal text-[var(--charcoal)]">
                  {val.title}
                </h3>
                <p className="font-body text-sm text-[rgba(42,43,42,0.7)] mt-3 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
