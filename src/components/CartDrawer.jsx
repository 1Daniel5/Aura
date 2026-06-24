import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { items, removeItem, updateQuantity, subtotal, isCartOpen, setIsCartOpen } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      <div
        className="absolute inset-0 bg-[rgba(42,43,42,0.3)]"
        onClick={() => setIsCartOpen(false)}
        style={{ animation: 'fadeIn 0.3s ease' }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-full max-w-[420px] bg-[var(--ivory)] shadow-[-4px_0_24px_rgba(42,43,42,0.1)] flex flex-col"
        style={{ animation: 'slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[rgba(42,43,42,0.1)]">
          <h2 className="font-display text-2xl text-[var(--charcoal)]">Your Cart</h2>
          <button onClick={() => setIsCartOpen(false)} aria-label="Close cart">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p className="font-body text-[rgba(42,43,42,0.5)] mb-4">Your cart is empty</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="btn-primary text-sm"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 pb-4 border-b border-[rgba(42,43,42,0.08)]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-body text-sm font-medium text-[var(--charcoal)] truncate">{item.name}</h3>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-[rgba(42,43,42,0.4)] hover:text-[var(--charcoal)] transition-colors"
                        aria-label={`Remove ${item.name}`}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>
                    <p className="font-mono text-sm text-[var(--charcoal)] mt-1">${item.price.toFixed(2)}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full border border-[rgba(42,43,42,0.2)] flex items-center justify-center text-sm hover:border-[var(--charcoal)] transition-colors"
                      >
                        −
                      </button>
                      <span className="font-mono text-sm w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full border border-[rgba(42,43,42,0.2)] flex items-center justify-center text-sm hover:border-[var(--charcoal)] transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[rgba(42,43,42,0.1)] bg-[var(--ivory)]">
            <div className="flex items-center justify-between mb-4">
              <span className="font-body text-sm text-[rgba(42,43,42,0.6)]">Subtotal</span>
              <span className="font-mono text-lg text-[var(--charcoal)]">${subtotal.toFixed(2)}</span>
            </div>
            <button className="btn-primary w-full text-center">
              Checkout
            </button>
            <p className="font-body text-xs text-[rgba(42,43,42,0.4)] text-center mt-3">
              Shipping calculated at checkout
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
