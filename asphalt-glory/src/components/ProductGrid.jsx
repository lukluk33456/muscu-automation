import ProductCard from './ProductCard.jsx';

export default function ProductGrid({ products, onView, onAddToCart }) {
  return (
    <section id="collection" className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: '#000' }}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px flex-1 max-w-20" style={{ background: 'rgba(255,215,0,0.25)' }} />
            <span
              className="font-black tracking-[0.35em] text-[#FFD700]"
              style={{ fontSize: '0.65rem' }}
            >
              SS 2025
            </span>
            <div className="h-px flex-1 max-w-20" style={{ background: 'rgba(255,215,0,0.25)' }} />
          </div>

          <h2
            className="font-black text-white mb-3"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              letterSpacing: '-0.01em',
              lineHeight: 1,
            }}
          >
            THE{' '}
            <span style={{ color: '#FFD700' }}>
              COLLECTION
            </span>
          </h2>
          <p className="text-gray-500 text-sm font-light tracking-widest">
            8 pièces. 1 vision. Luxe urbain absolu.
          </p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onView={onView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
