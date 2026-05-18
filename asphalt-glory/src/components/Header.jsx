import { useState } from 'react';
import { ShoppingCart, Menu, X, Zap } from 'lucide-react';

function AsphaltGloryLogo() {
  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className="relative flex items-center justify-center" style={{ width: 42, height: 42 }}>
        <svg viewBox="0 0 42 42" className="w-full h-full" style={{ overflow: 'visible' }}>
          <circle cx="21" cy="21" r="20" fill="#111" stroke="rgba(255,215,0,0.25)" strokeWidth="1" />
          <text
            x="21" y="29"
            textAnchor="middle"
            fill="white"
            fontSize="26"
            fontWeight="900"
            fontFamily="Inter, sans-serif"
          >
            A
          </text>
          <rect x="7" y="21.5" width="28" height="3" fill="#FFD700" rx="1.5" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className="font-black tracking-[0.18em] text-white"
          style={{ fontSize: '1rem', lineHeight: 1 }}
        >
          ASPHALT
        </span>
        <span
          className="font-black tracking-[0.18em]"
          style={{ fontSize: '1rem', lineHeight: 1.15, color: '#FFD700', marginTop: 1 }}
        >
          GLORY
        </span>
      </div>
    </div>
  );
}

const NAV_LINKS = ['COLLECTION', 'LOOKBOOK', 'DROPS', 'ABOUT'];

export default function Header({ cartCount, onCartClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: 'rgba(0,0,0,0.92)',
        borderBottom: '1px solid rgba(255,215,0,0.18)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <AsphaltGloryLogo />

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="relative text-xs font-bold tracking-widest text-white transition-colors duration-200 group"
                style={{ letterSpacing: '0.15em' }}
              >
                <span className="group-hover:text-[#FFD700] transition-colors duration-200">{link}</span>
                <span
                  className="absolute -bottom-1 left-0 h-px bg-[#FFD700] transition-all duration-300"
                  style={{ width: 0 }}
                  onMouseEnter={(e) => (e.currentTarget.style.width = '100%')}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <button
              onClick={onCartClick}
              className="relative flex items-center gap-2 text-white hover:text-[#FFD700] transition-colors duration-200"
              aria-label={`Panier — ${cartCount} article${cartCount !== 1 ? 's' : ''}`}
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span
                  className="absolute -top-2.5 -right-2.5 flex items-center justify-center text-black font-black rounded-full text-[10px]"
                  style={{
                    width: 18,
                    height: 18,
                    background: '#FFD700',
                    boxShadow: '0 0 8px rgba(255,215,0,0.7)',
                    animation: 'gold-pulse 2s ease-in-out infinite',
                  }}
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </button>

            <button
              className="md:hidden text-white hover:text-[#FFD700] transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div
          className="md:hidden border-t px-4 py-4"
          style={{
            background: 'rgba(8,8,8,0.98)',
            borderColor: 'rgba(255,215,0,0.12)',
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="flex items-center justify-between text-white text-xs font-bold tracking-[0.18em] py-3.5 border-b hover:text-[#FFD700] transition-colors duration-200"
              style={{ borderColor: 'rgba(255,215,0,0.1)' }}
              onClick={() => setMenuOpen(false)}
            >
              {link}
              <span className="text-[#FFD700] opacity-50">→</span>
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
