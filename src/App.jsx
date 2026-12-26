import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  Headphones,
  Watch,
  Smartphone,
  BatteryCharging,
  Cable,
  Speaker,
  ShieldCheck,
  Search,
  MapPin,
  Phone,
  MessageCircle,
  ArrowRight,
  Star,
  UserCheck,
  Package,
} from 'lucide-react';
import './App.css';

const SHOP = {
  name: 'Maya Mobile Accessories',
  owner: 'Prakash Gupta',
  address: '13/31 Back Side Bawa Plaza, WEA Karol Bagh, Gaffar Market, New Delhi - 5',
  phone: '+91 9711240144',
  phoneRaw: '919711240144',
};

const PRODUCTS = [
  {
    id: 1,
    name: 'ProBass ANC Earbuds v2',
    category: 'Audio & TWS',
    price: 1999,
    rating: 4.9,
    tag: 'Bestseller',
    desc: 'Active Noise Cancellation • 40H playtime • Deep Bass',
    bulk: 'Bulk pack available',
    icon: Headphones,
    specs: {
      Connectivity: 'Bluetooth 5.3',
      Battery: '40 Hours Total',
      Warranty: '6 Months Store Warranty',
    },
  },
  {
    id: 2,
    name: '65W GaN Triple-Port Charger',
    category: 'Fast Chargers',
    price: 1499,
    rating: 4.8,
    tag: 'Fast Charge',
    desc: 'Dual Type-C + USB-A • Laptop & Phone compatible',
    bulk: 'Wholesale rate on 10+ pcs',
    icon: BatteryCharging,
    specs: {
      Output: '65W PD + QC 4.0',
      Ports: '2x Type-C, 1x USB-A',
      Safety: 'Overheat & Surge Protection',
    },
  },
  {
    id: 3,
    name: 'UltraCall AMOLED Smart Watch',
    category: 'Smartwatches',
    price: 2799,
    rating: 4.7,
    tag: 'Hot Deal',
    desc: 'AMOLED display • Bluetooth calling • Metal strap',
    bulk: 'Bulk pack available',
    icon: Watch,
    specs: {
      Display: '1.96" AMOLED HD',
      Calling: 'Built-in Mic & Speaker',
      Waterproof: 'IP68 Rated',
    },
  },
  {
    id: 4,
    name: 'MagSafe Shockproof Matte Cover',
    category: 'Covers & Glass',
    price: 599,
    rating: 4.8,
    tag: 'Trending',
    desc: 'Strong magnetic ring • Shockproof corners • Slim fit',
    bulk: 'All latest models in stock',
    icon: ShieldCheck,
    specs: {
      Material: 'TPU + Matte Polycarbonate',
      Protection: 'Raised Camera Lip',
      Compatibility: 'iPhone & Android Series',
    },
  },
  {
    id: 5,
    name: '100W Braided Type-C Cable',
    category: 'Fast Chargers',
    price: 499,
    rating: 4.7,
    tag: 'Durable',
    desc: 'Nylon braided • 1.5m length • Super-fast data sync',
    bulk: 'Wholesale box available',
    icon: Cable,
    specs: {
      Power: 'Up to 100W PD',
      Length: '1.5 Meter',
      Material: 'Tangle-Free Braided',
    },
  },
  {
    id: 6,
    name: 'PulseMini Bluetooth Speaker',
    category: 'Audio & TWS',
    price: 1699,
    rating: 4.8,
    tag: 'Popular',
    desc: 'Punchy bass • RGB glow ring • Splash resistant',
    bulk: 'Bulk pack available',
    icon: Speaker,
    specs: {
      Output: '16W Stereo Sound',
      Battery: '12 Hours Playtime',
      Charging: 'Type-C Fast Charge',
    },
  },
];

const CATEGORIES = ['All', 'Audio & TWS', 'Fast Chargers', 'Covers & Glass', 'Smartwatches'];

const FLOATING_ICONS = [
  { Icon: Headphones, top: '14%', left: '6%', size: 46, dur: 9 },
  { Icon: Smartphone, top: '22%', left: '88%', size: 52, dur: 11 },
  { Icon: Watch, top: '58%', left: '8%', size: 42, dur: 10 },
  { Icon: BatteryCharging, top: '72%', left: '84%', size: 48, dur: 12 },
  { Icon: Cable, top: '42%', left: '48%', size: 40, dur: 14 },
  { Icon: Speaker, top: '84%', left: '28%', size: 44, dur: 10 },
  { Icon: ShieldCheck, top: '16%', left: '64%', size: 38, dur: 13 },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCat =
      selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const sendWhatsAppOrder = () => {
    if (cart.length === 0) return;
    const lines = cart.map(
      (item) => `• ${item.name} x${item.qty} = ₹${(item.price * item.qty).toLocaleString('en-IN')}`
    );
    const msg = encodeURIComponent(
      `Hi ${SHOP.name} (${SHOP.owner}), I want to order:\n${lines.join('\n')}\n\nTotal: ₹${totalPrice.toLocaleString('en-IN')}`
    );
    window.open(`https://wa.me/${SHOP.phoneRaw}?text=${msg}`, '_blank');
  };

  return (
    <div className="app-shell">
      <div className="floating-bg">
        {FLOATING_ICONS.map(({ Icon, top, left, size, dur }, idx) => (
          <motion.div
            key={idx}
            className="float-item"
            style={{ top, left }}
            animate={{
              y: [0, -22, 0, 16, 0],
              x: [0, 12, 0, -10, 0],
              rotate: [0, 10, -8, 8, 0],
            }}
            transition={{
              duration: dur,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Icon size={size} />
          </motion.div>
        ))}
      </div>

      <div className="app-content">
        {/* Navbar */}
        <header className="navbar">
          <div className="container nav-inner">
            <div className="brand-wrap">
              <a href="#" className="brand-logo">
                <Zap size={22} />
                MAYA MOBILE
              </a>
              <span className="wholesale-pill">WHOLESALE & RETAIL</span>
            </div>

            <nav className="nav-links">
              <a href="#products">Accessories</a>
              <a href="#contact">Store Location</a>
              <a href={`tel:${SHOP.phoneRaw}`}>Call Us</a>
            </nav>

            <div className="nav-actions">
              <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
                <ShoppingCart size={18} />
                <span>Cart</span>
                <span className="cart-badge">{totalItems}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Hero */}
        <main className="container">
          <section className="hero">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="hero-tag">
                <Star size={14} fill="currentColor" /> Gaffar Market, Karol Bagh • New Delhi - 5
              </div>
              <h1>
                Premium Mobile Accessories.{' '}
                <span>Best Wholesale Prices.</span>
              </h1>
              <p>
                Delhi's trusted hub for genuine wireless earbuds, 65W GaN
                chargers, MagSafe covers, smartwatches, braided cables &
                custom tempered glass — wholesale aur retail dono rates par.
              </p>
              <div className="hero-actions">
                <a href="#products" className="btn-primary">
                  Explore Catalog <ArrowRight size={18} />
                </a>
                <a
                  href={`https://wa.me/${SHOP.phoneRaw}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <MessageCircle size={18} /> Chat on WhatsApp
                </a>
              </div>
            </motion.div>

            <motion.div
              id="contact"
              className="hero-panel"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <h3>{SHOP.name}</h3>
              <div className="contact-list">
                <div className="contact-info-item">
                  <UserCheck size={18} color="#34d399" style={{ flexShrink: 0 }} />
                  <span>
                    Owner: <strong>{SHOP.owner}</strong>
                  </span>
                </div>
                <div className="contact-info-item">
                  <MapPin size={18} color="#34d399" style={{ flexShrink: 0 }} />
                  <span>{SHOP.address}</span>
                </div>
                <div className="contact-info-item">
                  <Phone size={18} color="#34d399" style={{ flexShrink: 0 }} />
                  <a href={`tel:${SHOP.phoneRaw}`}>{SHOP.phone}</a>
                </div>
              </div>
              <div className="stat-grid">
                <div className="stat-box">
                  <strong>100%</strong>
                  <span>Original Quality</span>
                </div>
                <div className="stat-box">
                  <strong>Wholesale</strong>
                  <span>& Retail Rates</span>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Products Section */}
          <section id="products" className="section">
            <div className="section-header">
              <h2>Featured Categories & Products</h2>
              <div className="search-box">
                <Search size={18} color="#94b4b0" />
                <input
                  type="text"
                  placeholder="Search earbuds, chargers, cases..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="filters">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`filter-chip ${
                    selectedCategory === cat ? 'active' : ''
                  }`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="product-grid">
              {filteredProducts.map((product, index) => {
                const Icon = product.icon;
                return (
                  <motion.div
                    key={product.id}
                    className="product-card"
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ y: -6 }}
                    onClick={() => setSelectedProduct(product)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div>
                      <div className="product-top">
                        <span className="product-rating">
                          <Star size={14} fill="currentColor" /> {product.rating}
                        </span>
                        <span className="product-tag">{product.tag}</span>
                      </div>

                      <div className="product-icon-box">
                        <Icon size={26} />
                      </div>

                      <h3>{product.name}</h3>
                      <p
                        style={{
                          color: 'var(--text-muted)',
                          fontSize: '0.9rem',
                          marginTop: 8,
                          lineHeight: 1.5,
                        }}
                      >
                        {product.desc}
                      </p>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          color: '#34d399',
                          fontSize: '0.8rem',
                          marginTop: 10,
                        }}
                      >
                        <Package size={14} /> {product.bulk}
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 12,
                      }}
                    >
                      <span className="product-price">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <button
                        className="btn-primary"
                        style={{ padding: '9px 14px', fontSize: '0.88rem' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product);
                        }}
                      >
                        Add <Plus size={16} />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            <strong>{SHOP.name}</strong> • Owner: <strong>{SHOP.owner}</strong>
            <br />
            {SHOP.address} | Call: {SHOP.phone}
          </div>
        </footer>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              className="modal-card"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <h3>{selectedProduct.name}</h3>
                <button
                  className="cart-btn"
                  style={{ padding: 8 }}
                  onClick={() => setSelectedProduct(null)}
                >
                  <X size={18} />
                </button>
              </div>
              <p style={{ color: 'var(--text-muted)', marginTop: 10 }}>
                {selectedProduct.desc}
              </p>
              <div className="modal-specs">
                {Object.entries(selectedProduct.specs).map(([key, val]) => (
                  <div key={key} className="spec-row">
                    <span>{key}</span>
                    <strong>{val}</strong>
                  </div>
                ))}
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span className="product-price">
                  ₹{selectedProduct.price.toLocaleString('en-IN')}
                </span>
                <button
                  className="btn-primary"
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          >
            <motion.aside
              className="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 24, stiffness: 220 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <h3>Your Cart ({totalItems})</h3>
                <button
                  className="cart-btn"
                  style={{ padding: 8 }}
                  onClick={() => setIsCartOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="drawer-items">
                {cart.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', marginTop: 20 }}>
                    Cart khaali hai. Accessories add karo!
                  </p>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="cart-item">
                      <div>
                        <strong style={{ fontSize: '0.94rem' }}>
                          {item.name}
                        </strong>
                        <div
                          style={{
                            color: '#34d399',
                            fontSize: '0.88rem',
                            marginTop: 4,
                          }}
                        >
                          ₹{(item.price * item.qty).toLocaleString('en-IN')}
                        </div>
                      </div>

                      <div className="qty-controls">
                        <button onClick={() => updateQty(item.id, -1)}>
                          <Minus size={14} />
                        </button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)}>
                          <Plus size={14} />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          style={{ borderColor: 'rgba(248,113,113,0.4)' }}
                        >
                          <Trash2 size={14} color="#f87171" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div
                style={{
                  borderTop: '1px solid var(--border-glow)',
                  paddingTop: 16,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 14,
                    fontSize: '1.05rem',
                  }}
                >
                  <span>Total</span>
                  <strong>₹{totalPrice.toLocaleString('en-IN')}</strong>
                </div>
                <button
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={sendWhatsAppOrder}
                >
                  <MessageCircle size={18} /> Order on WhatsApp
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}