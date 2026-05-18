import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: '100svh', background: '#000' }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,215,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Central radial glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 700,
          height: 700,
          background: 'radial-gradient(ellipse, rgba(255,215,0,0.07) 0%, transparent 65%)',
          borderRadius: '50%',
        }}
      />

      {/* Diagonal accent lines */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{ opacity: 0.07 }}
      >
        <div
          style={{
            position: 'absolute',
            top: '20%',
            left: '-20%',
            width: '160%',
            height: 1,
            background: 'linear-gradient(90deg, transparent, #FFD700, transparent)',
            transform: 'rotate(-8deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '75%',
            left: '-20%',
            width: '160%',
            height: 1,
            background: 'linear-gradient(90deg, transparent, #FFD700, transparent)',
            transform: 'rotate(-8deg)',
          }}
        />
      </div>

      <div className="relative z-10 text-center px-4 sm:px-8">
        {/* Season tag */}
        <div className="mb-6 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-[#FFD700] opacity-60" />
          <span
            className="text-[#FFD700] font-bold tracking-[0.4em] uppercase"
            style={{ fontSize: '0.65rem' }}
          >
            SS 2025 — Collection
          </span>
          <div className="h-px w-12 bg-[#FFD700] opacity-60" />
        </div>

        {/* Main title */}
        <h1 className="mb-4 select-none">
          <span
            className="block font-black text-white leading-[0.9]"
            style={{
              fontSize: 'clamp(4.5rem, 14vw, 11rem)',
              letterSpacing: '-0.02em',
            }}
          >
            ASPHALT
          </span>
          <span
            className="block font-black leading-[0.9] shimmer-gold"
            style={{
              fontSize: 'clamp(4.5rem, 14vw, 11rem)',
              letterSpacing: '-0.02em',
            }}
          >
            GLORY
          </span>
        </h1>

        {/* Gold separator */}
        <div className="flex items-center justify-center gap-4 my-8">
          <div className="h-px flex-1 max-w-24" style={{ background: 'rgba(255,215,0,0.3)' }} />
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#FFD700', boxShadow: '0 0 8px rgba(255,215,0,0.8)' }}
          />
          <div className="h-px flex-1 max-w-24" style={{ background: 'rgba(255,215,0,0.3)' }} />
        </div>

        <p
          className="text-gray-500 font-light tracking-[0.4em] uppercase mb-10"
          style={{ fontSize: '0.7rem' }}
        >
          Where the Street Meets Luxury
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#collection"
            className="relative group inline-flex items-center gap-3 px-10 py-4 font-black text-black text-xs tracking-widest uppercase overflow-hidden transition-all duration-300 hover:scale-[1.03]"
            style={{
              background: '#FFD700',
              clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)',
            }}
          >
            <span className="relative z-10">SHOP COLLECTION</span>
            <div
              className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"
              style={{ background: 'rgba(255,255,255,0.15)' }}
            />
          </a>

          <a
            href="#"
            className="inline-flex items-center gap-3 px-10 py-4 font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:scale-[1.03]"
            style={{
              color: '#FFD700',
              border: '1px solid rgba(255,215,0,0.35)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(255,215,0,0.9)')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255,215,0,0.35)')}
          >
            LOOKBOOK
          </a>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-center gap-10 mt-16 pt-10" style={{ borderTop: '1px solid rgba(255,215,0,0.08)' }}>
          {[
            { value: '8', label: 'Pieces' },
            { value: 'SS25', label: 'Season' },
            { value: '100%', label: 'Premium' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="font-black text-xl text-white">{value}</p>
              <p className="text-gray-600 text-[10px] font-semibold tracking-widest uppercase mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[#FFD700] text-[10px] font-bold tracking-[0.3em] opacity-50">SCROLL</span>
        <ChevronDown size={14} className="text-[#FFD700] opacity-50 animate-bounce" />
      </div>
    </section>
  );
}
