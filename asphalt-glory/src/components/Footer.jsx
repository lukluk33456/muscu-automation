import { Instagram, Twitter, Youtube } from 'lucide-react';

function AsphaltGloryLogoSmall() {
  return (
    <div className="flex items-center gap-2.5">
      <svg viewBox="0 0 36 36" className="w-9 h-9">
        <circle cx="18" cy="18" r="17" fill="#111" stroke="rgba(255,215,0,0.25)" strokeWidth="1" />
        <text x="18" y="25" textAnchor="middle" fill="white" fontSize="22" fontWeight="900" fontFamily="Inter, sans-serif">A</text>
        <rect x="6" y="18.5" width="24" height="2.5" fill="#FFD700" rx="1.25" />
      </svg>
      <div className="leading-none">
        <span className="block font-black text-white tracking-widest" style={{ fontSize: '0.85rem' }}>ASPHALT</span>
        <span className="block font-black tracking-widest" style={{ fontSize: '0.85rem', color: '#FFD700' }}>GLORY</span>
      </div>
    </div>
  );
}

const LINKS = {
  Marque: ['À propos', 'Notre histoire', 'Lookbook', 'Presse'],
  Collection: ['Tee-shirts', 'Hoodies', 'Cargos', 'Bombers', 'Caps', 'Sets'],
  Support: ['Livraison', 'Retours', 'Taille guide', 'FAQ', 'Contact'],
};

const SOCIALS = [
  { Icon: Instagram, label: 'Instagram', href: '#' },
  { Icon: Twitter, label: 'Twitter / X', href: '#' },
  { Icon: Youtube, label: 'YouTube', href: '#' },
];

export default function Footer() {
  return (
    <footer style={{ background: '#050505', borderTop: '1px solid rgba(255,215,0,0.1)' }}>
      {/* Top bar */}
      <div
        className="py-10 px-4 sm:px-6 lg:px-8"
        style={{ borderBottom: '1px solid rgba(255,215,0,0.07)' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-white font-black text-lg mb-1">
                REJOINS LA{' '}
                <span style={{ color: '#FFD700' }}>GLORY</span>
              </h3>
              <p className="text-gray-600 text-xs tracking-widest">Nouveautés exclusives et drops en avant-première</p>
            </div>
            <div className="flex w-full max-w-sm">
              <input
                type="email"
                placeholder="ton@email.com"
                className="flex-1 bg-[#0f0f0f] text-white text-xs px-4 py-3.5 outline-none placeholder-gray-700"
                style={{ border: '1px solid rgba(255,215,0,0.2)', borderRight: 'none' }}
                onFocus={(e) => (e.target.parentElement.querySelector('input').style.borderColor = 'rgba(255,215,0,0.6)')}
              />
              <button
                className="px-5 py-3.5 font-black text-black text-xs tracking-widest hover:bg-white transition-colors"
                style={{ background: '#FFD700', letterSpacing: '0.12em' }}
              >
                JOIN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <AsphaltGloryLogoSmall />
            <p className="text-gray-600 text-xs leading-relaxed mt-4 max-w-xs">
              ASPHALT GLORY est né du béton et de l'or — streetwear de luxe pour ceux qui refusent de choisir entre la rue et l'élégance.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {SOCIALS.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex items-center justify-center text-gray-600 hover:text-[#FFD700] transition-colors duration-200"
                  style={{
                    width: 34,
                    height: 34,
                    border: '1px solid rgba(255,215,0,0.15)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(255,215,0,0.5)')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255,215,0,0.15)')}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([section, links]) => (
            <div key={section}>
              <h4
                className="text-white font-black mb-4"
                style={{ fontSize: '0.65rem', letterSpacing: '0.25em' }}
              >
                {section.toUpperCase()}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-[#FFD700] transition-colors duration-200"
                      style={{ fontSize: '0.75rem' }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="py-5 px-4 sm:px-6 lg:px-8"
        style={{ borderTop: '1px solid rgba(255,215,0,0.07)' }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-700 text-xs">
            © 2025 ASPHALT GLORY. Tous droits réservés.
          </p>
          <div className="flex items-center gap-5">
            {['Confidentialité', 'CGV', 'Cookies'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-700 hover:text-[#FFD700] transition-colors"
                style={{ fontSize: '0.65rem', letterSpacing: '0.05em' }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
