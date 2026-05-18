import { useState, useRef, useCallback } from 'react';
import { Eye, Plus } from 'lucide-react';
import { getProductIcon } from './ProductIcons.jsx';

export default function ProductCard({ product, onView, onAddToCart }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const cardRef = useRef(null);
  const rafRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = cardRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setRotation({
        x: (y - 0.5) * -22,
        y: (x - 0.5) * 22,
      });
    });
  }, []);

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  };

  const handleAddToCart = () => {
    onAddToCart(product);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1200);
  };

  const icon = getProductIcon(product.category, selectedColor);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative"
      style={{ perspective: '900px' }}
    >
      <div
        className="relative overflow-hidden"
        style={{
          background: '#0f0f0f',
          border: `1px solid ${isHovered ? 'rgba(255,215,0,0.45)' : 'rgba(255,215,0,0.1)'}`,
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${isHovered ? 1.04 : 1})`,
          transformStyle: 'preserve-3d',
          boxShadow: isHovered
            ? '0 24px 70px rgba(255,215,0,0.22), 0 0 40px rgba(255,215,0,0.1), inset 0 0 80px rgba(255,215,0,0.02)'
            : '0 4px 24px rgba(0,0,0,0.6)',
          transition: 'transform 0.12s ease-out, box-shadow 0.35s ease, border-color 0.3s ease',
          willChange: 'transform',
        }}
      >
        {/* Badge */}
        {product.badge && (
          <div
            className="absolute top-3 left-3 z-20 px-2.5 py-1 text-black font-black"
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

        {/* Product visual area */}
        <div
          className="relative flex items-center justify-center overflow-hidden"
          style={{ height: 230, background: '#080808' }}
        >
          {/* Background grid */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,215,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,0.04) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          />

          {/* Hover glow */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ opacity: isHovered ? 1 : 0, transition: 'opacity 0.4s ease' }}
          >
            <div
              style={{
                width: 160,
                height: 160,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,215,0,0.18) 0%, transparent 70%)',
              }}
            />
          </div>

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-[rgba(255,215,0,0.3)]" />
          <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-[rgba(255,215,0,0.3)]" />
          <div className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-[rgba(255,215,0,0.3)]" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-[rgba(255,215,0,0.3)]" />

          {/* Icon */}
          <div
            className="relative z-10"
            style={{
              width: 100,
              height: 130,
              filter: isHovered
                ? 'drop-shadow(0 0 14px rgba(255,215,0,0.5))'
                : 'drop-shadow(0 4px 12px rgba(0,0,0,0.6))',
              transform: isHovered ? 'translateY(-4px) scale(1.06)' : 'translateY(0) scale(1)',
              transition: 'filter 0.35s ease, transform 0.35s ease',
            }}
          >
            {icon}
          </div>
        </div>

        {/* Info section */}
        <div className="p-4">
          {/* Category + price */}
          <div className="flex items-start justify-between mb-1.5">
            <div className="flex-1 min-w-0">
              <p
                className="text-[#FFD700] font-bold mb-1"
                style={{ fontSize: '0.6rem', letterSpacing: '0.2em' }}
              >
                {product.category.toUpperCase()}
              </p>
              <h3
                className="text-white font-black tracking-wider leading-tight"
                style={{ fontSize: '0.85rem' }}
              >
                {product.name}
              </h3>
            </div>
            <span
              className="font-black text-lg ml-2 shrink-0"
              style={{ color: '#FFD700' }}
            >
              €{product.price}
            </span>
          </div>

          {/* Color swatches */}
          <div className="flex items-center gap-2 mt-3 mb-4">
            {product.colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                title={product.colorNames[product.colors.indexOf(color)]}
                className="rounded-full transition-all duration-200 shrink-0"
                style={{
                  width: 18,
                  height: 18,
                  backgroundColor: color,
                  border: `2px solid ${selectedColor === color ? '#FFD700' : 'rgba(255,215,0,0.2)'}`,
                  boxShadow: selectedColor === color
                    ? '0 0 0 2px rgba(255,215,0,0.35), 0 0 8px rgba(255,215,0,0.5)'
                    : 'none',
                  transform: selectedColor === color ? 'scale(1.2)' : 'scale(1)',
                }}
              />
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => onView(product, selectedColor)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 font-bold text-[#FFD700] transition-all duration-200"
              style={{
                border: '1px solid rgba(255,215,0,0.3)',
                fontSize: '0.65rem',
                letterSpacing: '0.18em',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,215,0,0.9)';
                e.currentTarget.style.background = 'rgba(255,215,0,0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,215,0,0.3)';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <Eye size={13} />
              VIEW
            </button>

            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 font-black text-black transition-all duration-200"
              style={{
                background: addedFeedback ? '#22c55e' : '#FFD700',
                fontSize: '0.65rem',
                letterSpacing: '0.15em',
                clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)',
              }}
              onMouseEnter={(e) => {
                if (!addedFeedback) e.currentTarget.style.background = '#fff';
              }}
              onMouseLeave={(e) => {
                if (!addedFeedback) e.currentTarget.style.background = '#FFD700';
              }}
            >
              {addedFeedback ? (
                <>✓ AJOUTÉ</>
              ) : (
                <>
                  <Plus size={12} />
                  CART
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
