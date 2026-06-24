import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] rounded-lg overflow-hidden mb-3">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-[600ms]"
            style={{
              transform: isHovered ? 'scale(1.03)' : 'scale(1)',
              transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            loading="lazy"
          />
          {/* Quick Add Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              addItem(product.id);
            }}
            className="absolute bottom-3 right-3 bg-[var(--honey)] text-[var(--charcoal)] font-body text-xs font-semibold px-4 py-2 rounded-full opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105"
          >
            Add
          </button>
        </div>
        <h3 className="font-body text-base font-medium text-[var(--charcoal)]">{product.name}</h3>
        <p className="font-mono text-sm text-[var(--charcoal)] mt-1">${product.price.toFixed(2)}</p>
      </Link>
    </div>
  );
}
