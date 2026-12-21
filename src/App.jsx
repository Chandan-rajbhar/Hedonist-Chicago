import React, { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import BottomNav from './components/BottomNav';
import HomeView from './components/HomeView';
import MenuView from './components/MenuView';
import CatalogView from './components/CatalogView';
import BagView from './components/BagView';
import AccountView from './components/AccountView';
import StoresView from './components/StoresView';
import AuthView from './components/AuthView';
import ProductModal from './components/ProductModal';
import { PRODUCTS, CATEGORIES } from './data/hedonistData';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [catalogConfig, setCatalogConfig] = useState({
    title: 'NEWLY CRAFTED',
    filterType: 'new',
    searchQuery: '',
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [wishlist, setWishlist] = useState(['p1', 'p3']);
  const [bag, setBag] = useState([
    {
      ...PRODUCTS[0],
      selectedColor: PRODUCTS[0].colors[0],
      monogram: 'M.W.',
      foil: 'gold',
      quantity: 1,
    },
  ]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const handleSelectCategory = (categoryId) => {
    if (categoryId === 'new') {
      setCatalogConfig({ title: 'NEWLY CRAFTED', filterType: 'new', searchQuery: '' });
      setActiveTab('new');
      return;
    }
    if (categoryId === 'bestsellers') {
      setCatalogConfig({ title: 'BESTSELLERS', filterType: 'bestsellers', searchQuery: '' });
      setActiveTab('catalog');
      return;
    }
    if (categoryId === 'all') {
      setCatalogConfig({ title: 'ALL LEATHER GOODS', filterType: 'all', searchQuery: '' });
      setActiveTab('catalog');
      return;
    }
    const found = CATEGORIES.find((c) => c.id === categoryId);
    setCatalogConfig({
      title: found ? found.title : 'COLLECTION',
      filterType: categoryId,
      searchQuery: '',
    });
    setActiveTab('catalog');
  };

  const handleSearchSubmit = (query) => {
    setCatalogConfig({
      title: `SEARCH: "${query.toUpperCase()}"`,
      filterType: 'search',
      searchQuery: query,
    });
    setActiveTab('catalog');
  };

  const handleAddToBag = (item) => {
    setBag((prev) => [...prev, item]);
    triggerToast(`Added ${item.shortName} to Bag`);
  };

  const handleQuickAdd = (product) => {
    handleAddToBag({
      ...product,
      selectedColor: product.colors[0],
      monogram: '',
      foil: null,
      quantity: 1,
    });
  };

  const handleUpdateQty = (index, delta) => {
    setBag((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveBagItem = (index) => {
    setBag((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleToggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleMoveToWishlist = (index) => {
    const item = bag[index];
    if (item && !wishlist.includes(item.id)) {
      setWishlist((prev) => [...prev, item.id]);
    }
    handleRemoveBagItem(index);
    triggerToast('Moved to Wishlist');
  };

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="phone-frame">
      <div className="phone-screen">
        {showSplash && <SplashScreen />}

        {toast && (
          <div
            style={{
              position: 'absolute',
              top: '16px',
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: '#1A1816',
              color: '#FFFFFF',
              fontSize: '12px',
              fontWeight: 600,
              padding: '10px 18px',
              borderRadius: '999px',
              zIndex: 90,
              boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
              whiteSpace: 'nowrap',
            }}
          >
            {toast}
          </div>
        )}

        <div className="phone-scroll no-scrollbar">
          {!isAuthenticated ? (
            <AuthView
              onLogin={() => {
                setIsAuthenticated(true);
                triggerToast('Signed in to Hedonist Chicago®');
              }}
              onGuest={() => setIsAuthenticated(true)}
            />
          ) : (
            <>
      {activeTab === 'home' && (
        <HomeView
          onOpenSearch={() => setActiveTab('menu')}
          onOpenAccount={() => setActiveTab('account')}
          onSelectCategory={handleSelectCategory}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
        />
      )}

      {activeTab === 'menu' && (
        <MenuView
          onSelectCategory={handleSelectCategory}
          onSearchSubmit={handleSearchSubmit}
          onSelectProduct={setSelectedProduct}
        />
      )}

      {(activeTab === 'new' || activeTab === 'catalog') && (
        <CatalogView
          title={activeTab === 'new' ? 'NEWLY CRAFTED' : catalogConfig.title}
          filterType={activeTab === 'new' ? 'new' : catalogConfig.filterType}
          searchQuery={activeTab === 'new' ? '' : catalogConfig.searchQuery}
          onBack={() => setActiveTab('home')}
          onOpenSearch={() => setActiveTab('menu')}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
        />
      )}

      {activeTab === 'bag' && (
        <BagView
          bag={bag}
          onBack={() => setActiveTab('home')}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveBagItem}
          onMoveToWishlist={handleMoveToWishlist}
          onClearBag={() => setBag([])}
        />
      )}

      {activeTab === 'account' && <AccountView onBack={() => setActiveTab('home')} />}

      {activeTab === 'stores' && <StoresView />}
            </>
          )}
        </div>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToBag={handleAddToBag}
        />
      )}

      {isAuthenticated && (
        <BottomNav
          activeTab={activeTab === 'catalog' ? 'menu' : activeTab}
          onSelectTab={(tab) => {
            if (tab === 'new') {
              setCatalogConfig({ title: 'NEWLY CRAFTED', filterType: 'new', searchQuery: '' });
            }
            setActiveTab(tab);
          }}
          bagCount={bagCount}
        />
      )}
      </div>
    </div>
  );
}
