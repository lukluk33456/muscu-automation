import { useState, useCallback } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import ProductModal from './components/ProductModal.jsx';
import Footer from './components/Footer.jsx';
import { products } from './data/products.js';

export default function App() {
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [cartFlash, setCartFlash] = useState(false);

  const addToCart = useCallback((product) => {
    setCart((prev) => [...prev, product]);
    setCartFlash(true);
    setTimeout(() => setCartFlash(false), 600);
  }, []);

  const viewProduct = useCallback((product, color) => {
    setSelectedProduct(product);
    setSelectedColor(color || product.colors[0]);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedProduct(null);
    setSelectedColor(null);
  }, []);

  const handleCartClick = () => {
    // Could open a cart drawer — for now just visual feedback
  };

  return (
    <div
      className="min-h-screen font-inter"
      style={{ background: '#000', color: '#fff' }}
    >
      <Header
        cartCount={cart.length}
        onCartClick={handleCartClick}
        cartFlash={cartFlash}
      />

      <Hero />

      <ProductGrid
        products={products}
        onView={viewProduct}
        onAddToCart={addToCart}
      />

      <Footer />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          initialColor={selectedColor}
          onClose={closeModal}
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
}
