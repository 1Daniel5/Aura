import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { faqs } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(null);
  const formRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-form-col', {
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: formRef.current, start: 'top 80%' },
      });
      gsap.from('.contact-info-col', {
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.2,
        scrollTrigger: { trigger: formRef.current, start: 'top 80%' },
      });
    });
    return () => ctx.revert();
  }, []);

  const contactInfo = [
    { icon: '✉', label: 'Email', value: 'hello@aura.com' },
    { icon: '☎', label: 'Phone', value: '+1 (555) 123-4567' },
    { icon: '◎', label: 'Address', value: '123 Design Street, Portland, OR 97201' },
    { icon: '◷', label: 'Hours', value: 'Mon–Fri, 9am–6pm PST' },
  ];

  return (
    <div className="pt-[72px] min-h-screen">
      {/* Header */}
      <div className="section-padding pt-16 pb-4">
        <div className="content-max">
          <nav className="font-body text-xs text-[rgba(42,43,42,0.5)] mb-4">
            <Link to="/" className="hover:text-[var(--charcoal)]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--charcoal)]">Contact</span>
          </nav>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-[var(--charcoal)]">
            Get in Touch
          </h1>
          <p className="font-body text-lg text-[rgba(42,43,42,0.6)] mt-4 max-w-[600px]">
            We'd love to hear from you. Send us a message or reach out directly.
          </p>
        </div>
      </div>

      {/* Form + Info */}
      <section ref={formRef} className="section-padding pb-20 md:pb-28">
        <div className="content-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Form */}
            <div className="contact-form-col">
              <form className="space-y-5" onSubmit={e => e.preventDefault()}>
                <div>
                  <label className="block font-body text-xs font-semibold uppercase tracking-wider text-[var(--charcoal)] mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full bg-[var(--ivory)] border border-[rgba(42,43,42,0.15)] rounded-lg px-4 py-3.5 font-body text-sm text-[var(--charcoal)] placeholder-[rgba(42,43,42,0.3)] outline-none transition-all focus:border-[var(--honey)] focus:ring-[3px] focus:ring-[rgba(255,176,28,0.15)]"
                  />
                </div>
                <div>
                  <label className="block font-body text-xs font-semibold uppercase tracking-wider text-[var(--charcoal)] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full bg-[var(--ivory)] border border-[rgba(42,43,42,0.15)] rounded-lg px-4 py-3.5 font-body text-sm text-[var(--charcoal)] placeholder-[rgba(42,43,42,0.3)] outline-none transition-all focus:border-[var(--honey)] focus:ring-[3px] focus:ring-[rgba(255,176,28,0.15)]"
                  />
                </div>
                <div>
                  <label className="block font-body text-xs font-semibold uppercase tracking-wider text-[var(--charcoal)] mb-2">
                    Subject
                  </label>
                  <select className="w-full bg-[var(--ivory)] border border-[rgba(42,43,42,0.15)] rounded-lg px-4 py-3.5 font-body text-sm text-[var(--charcoal)] outline-none transition-all focus:border-[var(--honey)] focus:ring-[3px] focus:ring-[rgba(255,176,28,0.15)]">
                    <option>General Inquiry</option>
                    <option>Order Support</option>
                    <option>Returns</option>
                    <option>Wholesale</option>
                  </select>
                </div>
                <div>
                  <label className="block font-body text-xs font-semibold uppercase tracking-wider text-[var(--charcoal)] mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="How can we help?"
                    className="w-full bg-[var(--ivory)] border border-[rgba(42,43,42,0.15)] rounded-lg px-4 py-3.5 font-body text-sm text-[var(--charcoal)] placeholder-[rgba(42,43,42,0.3)] outline-none transition-all focus:border-[var(--honey)] focus:ring-[3px] focus:ring-[rgba(255,176,28,0.15)] resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="contact-info-col">
              <div className="space-y-6">
                {contactInfo.map(item => (
                  <div key={item.label} className="flex items-start gap-4">
                    <span className="text-2xl w-10 text-center flex-shrink-0">{item.icon}</span>
                    <div>
                      <p className="font-body text-xs font-semibold uppercase tracking-wider text-[var(--charcoal)]">
                        {item.label}
                      </p>
                      <p className="font-body text-base text-[var(--charcoal)] mt-1">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-[var(--ivory)] section-padding py-20 md:py-28">
        <div className="content-max max-w-[800px] mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-light text-[var(--charcoal)] text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-[rgba(42,43,42,0.1)]">
            {faqs.map(faq => (
              <div key={faq.id} className="py-5">
                <button
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  className="flex items-center justify-between w-full text-left group"
                >
                  <span className="font-body text-base font-medium text-[var(--charcoal)] pr-4">
                    {faq.question}
                  </span>
                  <span className="text-[var(--charcoal)] flex-shrink-0 text-lg transition-transform duration-300" style={{
                    transform: openFaq === faq.id ? 'rotate(45deg)' : 'rotate(0)',
                  }}>
                    +
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{
                    maxHeight: openFaq === faq.id ? '200px' : '0',
                    opacity: openFaq === faq.id ? 1 : 0,
                  }}
                >
                  <p className="font-body text-sm text-[rgba(42,43,42,0.7)] pt-3 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
