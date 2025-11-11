import React, { useState } from 'react';
import Header from './components/Header';
import { ProductList } from './components/ProductList';
import { ShoppingCart } from './components/ShoppingCart';
import { Product, CartItem } from './types/Product';
import { products } from './data/products';
import './TiendaApp.css';
import SearchBar from './components/SearchBar';
import CategoryBar from './components/CategoryBar';
import AuthModal from './components/AuthModal';

import { currentUser, User, addPoints, spendPoints } from './utils/auth';
import { levelFor, pointsFromAmount } from './utils/levelup';

function TiendaApp() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('Todos');
  const [user, setUser] = useState<User | null>(currentUser());

  function sortByPreferences<T extends { category: string }>(list: T[], prefs: string[]): T[] {
    if (!prefs || prefs.length === 0) return list;
    const rank = new Map(prefs.map((c, i) => [c, i]));
    return list
      .map((p, idx) => ({ p, idx }))
      .sort((a, b) => {
        const ra = rank.has(a.p.category) ? (rank.get(a.p.category) as number) : Number.MAX_SAFE_INTEGER;
        const rb = rank.has(b.p.category) ? (rank.get(b.p.category) as number) : Number.MAX_SAFE_INTEGER;
        if (ra !== rb) return ra - rb;
        return a.idx - b.idx;
      })
      .map(({ p }) => p);
  }

  const CATEGORIES = [
    'Todos',
    'Juegos de Mesa',
    'Accesorios',
    'Consolas',
    'Computadores Gamers',
    'Sillas Gamers',
    'Mouse',
    'Mousepad',
    'Polera Personalizada',
  ];

  const session = (() => {
    try { return JSON.parse(localStorage.getItem('lvlup_session') || 'null'); }
    catch { return null; }
  })();
  const discount = session?.duoc ? 0.20 : 0;

  const handleAddToCart = (product: Product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        setCartItems(cartItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        ));
      }
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const handleRemoveFromCart = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) {
      handleRemoveFromCart(id);
      return;
    }
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: Math.min(quantity, item.stock) } : item
    ));
  };

  const norm = (s: string) =>
    s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const filteredProducts = products.filter((p) => {
    const matchCat = category === 'Todos' || norm(p.category) === norm(category);
    const q = norm(query);
    const matchQuery =
      !q || norm(p.name).includes(q) || norm(p.description).includes(q);
    return matchCat && matchQuery;
  });
  const prefs = user?.preferences ?? [];
  const visibleProducts = sortByPreferences(filteredProducts, prefs);

  function handleCheckout(info: {
    subtotal: number; bestPct: number; bestDiscount: number;
    redeemPoints: number; redeemCLP: number; total: number;
  }) {
    if (!user) return;
    const earned = pointsFromAmount(info.total);
    addPoints(user.email, earned);
    if (info.redeemPoints > 0) spendPoints(user.email, info.redeemPoints);
    const refreshed = currentUser();
    setUser(refreshed);
    setCartItems([]);
    setIsCartOpen(false);
  }

  return (
    <div className="tienda-theme">
      <Header
        cartItemCount={cartItems.length}
        onCartClick={() => setIsCartOpen(true)}
        onLoginClick={() => setIsAuthOpen(true)}
        isLogged={!!user}
        userName={user?.name}
      />

      <main className="main-content">
        <div className="container">
          <div className="container-tienda">
            <SearchBar query={query} onChange={setQuery} />
          </div>

          <div className="container-tienda">
            <CategoryBar
              categories={CATEGORIES}
              active={category}
              onChange={setCategory}
            />
          </div>

          <h2 className="section-title text-white fw-bold text-center my-4">Nuestros Productos</h2>
          <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />
        </div>
      </main>

      <ShoppingCart
        cartItems={cartItems}
        onRemoveFromCart={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        discount={discount}
        userPoints={user?.points ?? 0}
        levelPoints={user?.points ?? 0}
        onCheckout={handleCheckout}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuth={(u) => { setUser(u); setIsAuthOpen(false); }}
      />
    </div>
  );
}

export default TiendaApp;
