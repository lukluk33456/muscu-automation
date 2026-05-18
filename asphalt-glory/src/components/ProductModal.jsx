import { useState, useEffect, useCallback } from 'react';
import { X, Plus, Minus, ShoppingBag, Star } from 'lucide-react';
import { getProductIcon } from './ProductIcons.jsx';

export default function ProductModal({ product, initialColor, onClose, onAddToCart }) {
  const [selectedColor, setSelectedColor] = useState(initialColor || product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[2] || product.sizes?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setIsVisible(true));
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleClose = useCallback(() => {
    setIsVisible(false);
    setTimeout(onClose, 220);
  }, [onClose]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) onAddToCart(product);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  const icon = getProductIcon(product.category, selectedColor);

  const colorName =
    product.colorNames?.[product.colors.indexOf(selectedColor)] || selectedColor;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{
        background: isVisible ? 'rgba(0,0,0,0.88)' : 'rgba(0,0,0,0)',
        backdropFilter: isVisible ? 'blur(12px)' : 'blur(0px)',
        transition: 'background 0.22s ease, backdrop-filter 0.22s ease',
      }}
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div
        className="relative w-full overflow-hidden"
        style={{
          maxWidth: 900,
          maxHeight: '90vh',
          background: '#0a0a0a',
          border: '1px solid rgba(255,215,0,0.2)',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'scale(1) translateY(0)' : 'scale(0.94) translateY(20px)',
          transition: 'opacity 0.22s ease, transform 0.22s ease',
          overflowY: 'auto',
        }}
      >
        {/* Gold top accent line */}
        <div style={{ height: 2, background: 'linear-gradient(90deg, transparent, #FFD700, transparent)' }} />

        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          style={{
            width: 36,
            height: 36,
            border: '1px solid rgba(255,215,0,0.2)',
            background: 'rgba(255,215,0,0.05)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255,215,0,0.6)';
            e.currentTarget.style.color = '#FFD700';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255,215,0,0.2)';
            e.currentTarget.style.color = '';
          }}
        >
          <X size={16} />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Left — product visual */}
          <div
            className="relative flex items-center justify-center overflow-hidden"
            style={{
              minHeight: 340,
              background: '#060606',
              borderRight: '1px solid rgba(255,215,0,0.1)',
            }}
          >
            {/* Grid */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,215,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,0.04) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />

            {/* Central glow */}
            <div
              className="absolute"
              style={{
                width: 250,
                height: 250,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,215,0,0.13) 0%, transparent 70%)',
              }}
            />

            {/* Spinning icon */}
            <div
              className="relative z-10 animate-product-rock"
              style={{
                width: 150,
                height: 190,
                filter: 'drop-shadow(0 0 18px rgba(255,215,0,0.4)) drop-shadow(0 8px 24px rgba(0,0,0,0.8))',
                transformStyle: 'preserve-3d',
              }}
            >
              {icon}
            </div>

            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[rgba(255,215,0,0.3)]" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[rgba(255,215,0,0.3)]" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[rgba(255,215,0,0.3)]" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[rgba(255,215,0,0.3)]" />

            {/* Badge */}
            {product.badge && (
              <div
                className="absolute top-4 left-4 px-3 py-1 text-black font-black"
                style={{
                  background: '#FFD700',
                  fontSize: '0.6rem',
                  letterSpacing: '0.15em',
                  clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)',
                }}
              >
                {product.badge}
              </div>
            )}

            {/* Reviews */}
            <div
              className="absolute bottom-4 left-4 right-4 flex items-center gap-1"
              style={{ opacity: 0.6 }}
            >
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={10} fill="#FFD700" color="#FFD700" />
              ))}
              <span className="text-white text-[10px] font-semibold ml-1">4.9 (128 avis)</span>
            </div>
          </div>

          {/* Right — info */}
          <div className="p-6 sm:p-8 flex flex-col">
            {/* Category */}
            <p
              className="text-[#FFD700] font-bold mb-2"
              style={{ fontSize: '0.6rem', letterSpacing: '0.25em' }}
            >
              ASPHALT GLORY — {product.category.toUpperCase()}
            </p>

            {/* Name */}
            <h2
              className="text-white font-black mb-1"
              style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', letterSpacing: '-0.01em', lineHeight: 1 }}
            >
              {product.name}
            </h2>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-5">
              <span
                className="font-black"
                style={{ fontSize: '2rem', color: '#FFD700', lineHeight: 1 }}
              >
                €{product.price}
              </span>
              <span className="text-gray-600 text-sm line-through">
                €{Math.round(product.price * 1.25)}
              </span>
              <span className="text-green-500 text-xs font-bold">-20%</span>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Color selection */}
            <div className="mb-5">
              <p
                className="text-white font-bold mb-3"
                style={{ fontSize: '0.7rem', letterSpacing: '0.2em' }}
              >
                COULEUR —{' '}
                <span style={{ color: '#FFD700' }}>{colorName}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((color, idx) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    title={product.colorNames?.[idx]}
                    className="rounded-full transition-all duration-200"
                    style={{
                      width: 26,
                      height: 26,
                      backgroundColor: color,
                      border: `2px solid ${selectedColor === color ? '#FFD700' : 'rgba(255,255,255,0.12)'}`,
                      boxShadow: selectedColor === color
                        ? '0 0 0 3px rgba(255,215,0,0.3), 0 0 12px rgba(255,215,0,0.5)'
                        : 'none',
                      transform: selectedColor === color ? 'scale(1.18)' : 'scale(1)',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Size selection */}
            {product.sizes && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <p
                    className="text-white font-bold"
                    style={{ fontSize: '0.7rem', letterSpacing: '0.2em' }}
                  >
                    TAILLE —{' '}
                    <span style={{ color: '#FFD700' }}>{selectedSize}</span>
                  </p>
                  <a
                    href="#"
                    className="text-gray-500 hover:text-[#FFD700] transition-colors"
                    style={{ fontSize: '0.65rem', letterSpacing: '0.1em' }}
                  >
                    GUIDE DES TAILLES
                  </a>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className="font-bold transition-all duration-200"
                      style={{
                        padding: '6px 12px',
                        fontSize: '0.65rem',
                        letterSpacing: '0.1em',
                        background:
                          selectedSize === size ? '#FFD700' : 'transparent',
                        color: selectedSize === size ? '#000' : 'rgba(255,255,255,0.5)',
                        border: `1px solid ${selectedSize === size ? '#FFD700' : 'rgba(255,255,255,0.12)'}`,
                      }}
                      onMouseEnter={(e) => {
                        if (selectedSize !== size) {
                          e.currentTarget.style.borderColor = 'rgba(255,215,0,0.5)';
                          e.currentTarget.style.color = '#FFD700';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (selectedSize !== size) {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                          e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                        }
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to cart */}
            <div className="flex gap-3 mb-6">
              <div
                className="flex items-center"
                style={{ border: '1px solid rgba(255,215,0,0.2)' }}
              >
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex items-center justify-center w-10 h-11 text-white hover:text-[#FFD700] transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span
                  className="w-10 text-center text-white font-bold"
                  style={{ fontSize: '0.9rem' }}
                >
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex items-center justify-center w-10 h-11 text-white hover:text-[#FFD700] transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 py-3 font-black text-black transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: addedFeedback ? '#22c55e' : '#FFD700',
                  fontSize: '0.7rem',
                  letterSpacing: '0.18em',
                  clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
                  transition: 'background 0.3s ease, transform 0.15s ease',
                }}
              >
                <ShoppingBag size={15} />
                {addedFeedback ? `✓ AJOUTÉ AU PANIER` : `AJOUTER AU PANIER`}
              </button>
            </div>

            {/* Specs */}
            <div
              className="pt-5"
              style={{ borderTop: '1px solid rgba(255,215,0,0.1)' }}
            >
              <p
                className="text-white font-bold mb-3"
                style={{ fontSize: '0.7rem', letterSpacing: '0.2em' }}
              >
                CARACTÉRISTIQUES
              </p>
              <div className="space-y-2">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex items-start justify-between gap-4">
                    <span
                      className="text-gray-600 font-semibold shrink-0"
                      style={{ fontSize: '0.68rem', letterSpacing: '0.05em' }}
                    >
                      {key}
                    </span>
                    <span
                      className="text-gray-300 text-right"
                      style={{ fontSize: '0.68rem' }}
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust badges */}
            <div
              className="mt-5 pt-5 flex items-center gap-6"
              style={{ borderTop: '1px solid rgba(255,215,0,0.08)' }}
            >
              {[
                { icon: '🚚', label: 'Livraison 48h' },
                { icon: '↩', label: 'Retour 30j' },
                { icon: '🔒', label: 'Paiement sécurisé' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <span style={{ fontSize: '0.75rem' }}>{icon}</span>
                  <span className="text-gray-600" style={{ fontSize: '0.6rem', letterSpacing: '0.05em' }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
