import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, Sparkles, Sliders, Eye, History, Archive, CheckCircle, 
  Trash2, CreditCard, ChevronRight, HelpCircle, ShieldCheck, ArrowRight, Heart, Grid, List,
  Phone, MessageSquare, Send, Clock, Copy, Check, Home, X
} from 'lucide-react';

import { Product, CartItem, Order } from './types';
import { PRODUCTS } from './data/products';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import Manifesto from './components/Manifesto';
import LandingPortal from './components/LandingPortal';
import DonationModal from './components/DonationModal';
import ProfileSettingsModal from './components/ProfileSettingsModal';
import { formatCurrency } from './lib/translations';

export default function App() {
  // Navigation states
  const [currentView, setCurrentView] = useState<'shop' | 'about'>('shop');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'tops' | 'bottoms' | 'outerwear' | 'accessories'>('all');
  const [selectedGender, setSelectedGender] = useState<'all' | 'men' | 'women' | 'unisex'>('all');
  const [selectedTag, setSelectedTag] = useState<'all' | 'tank tops' | 'crop tops' | 'pants' | 'hats' | 'hoodies' | 'tops' | 'accessories'>('all');
  
  // Language, Currency & Saved state
  const [currency, setCurrency] = useState<'USD' | 'KSh' | 'EUR'>(() => {
    try {
      return (localStorage.getItem('ifykyk_currency') as 'USD' | 'KSh' | 'EUR') || 'USD';
    } catch (e) {
      return 'USD';
    }
  });
  const [language, setLanguage] = useState<'en' | 'sw' | 'pt'>(() => {
    try {
      return (localStorage.getItem('ifykyk_language') as 'en' | 'sw' | 'pt') || 'en';
    } catch (e) {
      return 'en';
    }
  });
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ifykyk_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const handleToggleFavorite = (id: string) => {
    let nextFavs = [...favorites];
    if (nextFavs.includes(id)) {
      nextFavs = nextFavs.filter(favId => favId !== id);
      showToast('Removed from saved items', 'info');
    } else {
      nextFavs.push(id);
      showToast('Saved to your favorites', 'success');
    }
    setFavorites(nextFavs);
    try {
      localStorage.setItem('ifykyk_favorites', JSON.stringify(nextFavs));
    } catch (e) {
      console.error(e);
    }
  };

  const handleCurrencyChange = (newCurrency: 'USD' | 'KSh' | 'EUR') => {
    setCurrency(newCurrency);
    try {
      localStorage.setItem('ifykyk_currency', newCurrency);
    } catch (e) {
      console.error(e);
    }
    showToast(`Currency format updated to ${newCurrency}`, 'info');
  };

  const handleLanguageChange = (newLanguage: 'en' | 'sw' | 'pt') => {
    setLanguage(newLanguage);
    try {
      localStorage.setItem('ifykyk_language', newLanguage);
    } catch (e) {
      console.error(e);
    }
    const nameMap = { en: 'English', sw: 'Kiswahili', pt: 'Português' };
    showToast(`Language updated to ${nameMap[newLanguage]}`, 'info');
  };

  const handleGoHome = () => {
    setCurrentView('shop');
    setSelectedCategory('all');
    setSelectedGender('all');
    setSelectedTag('all');
    setSearchTerm('');
    setShowFavoritesOnly(false);
    setSelectedProduct(null);
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setIsProfileSettingsOpen(false);
    setIsDonationOpen(false);
    setIsContactWidgetOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Modal & Drawer toggles
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProfileSettingsOpen, setIsProfileSettingsOpen] = useState(false);
  const [checkoutDiscount, setCheckoutDiscount] = useState(0);
  const [checkoutPromo, setCheckoutPromo] = useState('');
  const [isDonationOpen, setIsDonationOpen] = useState(false);

  // Theme state
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('ifykyk_theme');
      return (saved as 'dark' | 'light') || 'dark';
    } catch (e) {
      return 'dark';
    }
  });

  const handleToggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try {
      localStorage.setItem('ifykyk_theme', nextTheme);
    } catch (e) {
      console.error(e);
    }
  };

  // View Layout state (Grid/List)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>(() => {
    try {
      const saved = localStorage.getItem('ifykyk_viewmode');
      return (saved as 'grid' | 'list') || 'grid';
    } catch (e) {
      return 'grid';
    }
  });

  const handleToggleViewMode = (mode: 'grid' | 'list') => {
    setViewMode(mode);
    try {
      localStorage.setItem('ifykyk_viewmode', mode);
    } catch (e) {}
  };

  // Filter clickable toggles
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);

  // Floating Help Desk Contact Widget toggle
  const [isContactWidgetOpen, setIsContactWidgetOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('sizing');
  const [contactMessage, setContactMessage] = useState('');
  const [isContactCopied, setIsContactCopied] = useState<'email' | 'phone' | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleCopyContact = (type: 'email' | 'phone', text: string) => {
    try {
      navigator.clipboard.writeText(text);
      setIsContactCopied(type);
      setTimeout(() => setIsContactCopied(null), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  // Authentication & Web3 States
  const [user, setUser] = useState<{ email: string; name: string; authMethod: 'google' | 'passkey' | 'email' | 'guest' } | null>(null);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [walletBalance, setWalletBalance] = useState<string | null>(null);

  // Local Storage state management
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Toast / Status notification overlay
  const [toast, setToast] = useState<{ show: boolean; msg: string; type: 'success' | 'info' }>({
    show: false,
    msg: '',
    type: 'success'
  });

  // Load from local storage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('ifykyk_cart');
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedOrders = localStorage.getItem('ifykyk_orders');
      if (savedOrders) setOrders(JSON.parse(savedOrders));

      // Authenticated User Session loading
      const savedUser = localStorage.getItem('ifykyk_user_session');
      if (savedUser) setUser(JSON.parse(savedUser));

      // Wallet states loading
      const savedWallet = localStorage.getItem('ifykyk_wallet_address');
      const savedBalance = localStorage.getItem('ifykyk_wallet_balance') || '0.00';
      if (savedWallet) {
        setWalletAddress(savedWallet);
        setWalletBalance(savedBalance);
      }
    } catch (e) {
      console.error('Error loading persistent data', e);
    }
  }, []);

  // Sync helpers
  const syncCart = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    localStorage.setItem('ifykyk_cart', JSON.stringify(updatedCart));
  };

  // User Actions
  const handleUserLogin = (loggedInUser: { email: string; name: string; authMethod: 'google' | 'passkey' | 'email' | 'guest' }) => {
    setUser(loggedInUser);
    localStorage.setItem('ifykyk_user_session', JSON.stringify(loggedInUser));
    showToast(`Access Granted: Welcome, ${loggedInUser.name}!`, 'success');
  };

  const handleSignOut = () => {
    setUser(null);
    localStorage.removeItem('ifykyk_user_session');
    showToast('Returning to the landing page.', 'info');
  };

  // Web3 Wallet Actions
  const handleConnectWallet = async () => {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      try {
        const provider = (window as any).ethereum;
        const accounts = await provider.request({ method: 'eth_requestAccounts' });
        if (accounts && accounts.length > 0) {
          const address = accounts[0];
          const balanceHex = await provider.request({
            method: 'eth_getBalance',
            params: [address, 'latest']
          });
          const balanceEth = (parseInt(balanceHex, 16) / 1e18).toFixed(4);
          
          setWalletAddress(address);
          setWalletBalance(balanceEth);
          localStorage.setItem('ifykyk_wallet_address', address);
          localStorage.setItem('ifykyk_wallet_balance', balanceEth);
          showToast(`Wallet ${address.slice(0, 6)}... connected!`, 'success');
        }
      } catch (err) {
        console.warn('Injected web3 connection failed, falling back to simulated ledger pair', err);
        triggerSimulatedWallet();
      }
    } else {
      triggerSimulatedWallet();
    }
  };

  const triggerSimulatedWallet = () => {
    // Elegant simulation fallback for restricted iframe sandbox preview
    const randomAddress = `0x${Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join('')}`;
    const randomBalance = (Math.random() * 5 + 0.1).toFixed(4);
    
    setWalletAddress(randomAddress);
    setWalletBalance(randomBalance);
    localStorage.setItem('ifykyk_wallet_address', randomAddress);
    localStorage.setItem('ifykyk_wallet_balance', randomBalance);
    showToast(`Secure Web3 pairing active: ${randomAddress.slice(0,6)}... (${randomBalance} ETH)`, 'success');
  };

  const handleDisconnectWallet = () => {
    setWalletAddress(null);
    setWalletBalance(null);
    localStorage.removeItem('ifykyk_wallet_address');
    localStorage.removeItem('ifykyk_wallet_balance');
    showToast('Crypto wallet unlinked from session', 'info');
  };

  // Add Item to Cart
  const handleAddToCart = (product: Product, size: string) => {
    const existingIndex = cart.findIndex(
      (item) => item.product.id === product.id && item.selectedSize === size
    );

    let updatedCart: CartItem[] = [];
    if (existingIndex > -1) {
      updatedCart = [...cart];
      updatedCart[existingIndex].quantity += 1;
    } else {
      updatedCart = [...cart, { product, selectedSize: size, quantity: 1 }];
    }

    syncCart(updatedCart);
    showToast(`Secured ${product.name} [Size: ${size}] to your shopping bag`, 'success');
  };

  // Update Cart Quantity
  const handleUpdateQty = (productId: string, size: string, change: number) => {
    const updatedCart = cart
      .map((item) => {
        if (item.product.id === productId && item.selectedSize === size) {
          const newQty = item.quantity + change;
          return { ...item, quantity: Math.max(1, newQty) };
        }
        return item;
      });
    syncCart(updatedCart);
  };

  // Remove Item from Cart
  const handleRemoveCartItem = (productId: string, size: string) => {
    const updatedCart = cart.filter(
      (item) => !(item.product.id === productId && item.selectedSize === size)
    );
    syncCart(updatedCart);
    showToast('Removed item from shopping bag', 'info');
  };

  // Handle Checkout submission success
  const handleOrderSuccess = (order: Order) => {
    // Clear cart completely
    syncCart([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);

    // Refresh order ledger state
    const savedOrders = JSON.parse(localStorage.getItem('ifykyk_orders') || '[]');
    setOrders(savedOrders);

    showToast(`Order ${order.id} authenticated! Saved to digital receipt ledger.`, 'success');
  };

  // Toast assistant
  const showToast = (msg: string, type: 'success' | 'info' = 'success') => {
    setToast({ show: true, msg, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 4000);
  };

  // Filter catalogue list
  const filteredProducts = PRODUCTS.filter((prod) => {
    const matchesSearch = prod.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      prod.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.material.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || prod.category === selectedCategory;

    const matchesGender = selectedGender === 'all' 
      ? true 
      : selectedGender === 'unisex' 
        ? prod.gender === 'unisex'
        : prod.gender === selectedGender || prod.gender === 'unisex';

    const matchesTag = selectedTag === 'all'
      ? true
      : prod.tags.some(t => {
          const normT = t.toLowerCase().trim();
          const normSel = selectedTag.toLowerCase().trim();
          if (normT === normSel) return true;
          if (normSel === 'hoodies' && (normT === 'hoodie' || normT === 'hoodies' || normT === 'jacket')) return true;
          if (normSel === 'hats' && (normT === 'hat' || normT === 'hats' || normT === 'beanie')) return true;
          if (normSel === 'pants' && (normT === 'pants' || normT === 'bottoms' || normT === 'trousers')) return true;
          if (normSel === 'crop tops' && (normT === 'crop top' || normT === 'crop tops')) return true;
          if (normSel === 'tank tops' && (normT === 'tank top' || normT === 'tank tops')) return true;
          if (normSel === 'tops' && (normT === 'tops' || normT === 'tee')) return true;
          if (normSel === 'accessories' && (normT === 'accessories' || normT === 'hat' || normT === 'hats' || normT === 'beanie')) return true;
          return normT.includes(normSel) || normSel.includes(normT);
        });

    return matchesSearch && matchesCategory && matchesGender && matchesTag;
  });

  const clearAllHistory = () => {
    if (confirm('Verify: Erase mock orders receipt and clear active cart history?')) {
      localStorage.removeItem('ifykyk_orders');
      localStorage.removeItem('ifykyk_cart');
      setCart([]);
      setOrders([]);
      showToast('Receipt ledger and active cart successfully wiped', 'info');
    }
  };

  // GUEST / UNAUTHENTICATED ROUTER PRE-EMPTIVE
  if (!user) {
    return <LandingPortal onEnter={handleUserLogin} />;
  }

  return (
    <div 
      id="store-wrapper" 
      className={`min-h-screen flex flex-col justify-between font-sans transition-all duration-300 selection:bg-white selection:text-black ${theme} ${
        theme === 'light' 
          ? 'bg-zinc-50 text-neutral-900 border-zinc-100' 
          : 'bg-[#050505] text-white border-neutral-950'
      }`}
    >
      
      {/* Toast Alert Banner */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            id="global-toast-banner"
            className={`fixed top-24 right-4 z-50 flex items-center gap-2 px-4 py-3 shadow-xl border text-xs font-mono font-medium ${
              toast.type === 'success' 
                ? 'bg-neutral-950 border-emerald-950 text-emerald-400' 
                : 'bg-neutral-950 border-neutral-800 text-neutral-300'
            }`}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
          >
            {toast.type === 'success' ? (
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            ) : (
              <span className="h-2 w-2 rounded-full bg-neutral-400" />
            )}
            <span>{toast.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Bar */}
      <Navbar
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={(view) => {
          setCurrentView(view);
          setSelectedProduct(null);
          setIsCartOpen(false);
          setIsCheckoutOpen(false);
          setIsProfileSettingsOpen(false);
          setIsDonationOpen(false);
          setIsContactWidgetOpen(false);
        }}
        currentView={currentView}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        
        // Auth and custom links
        user={user}
        onSignOut={handleSignOut}
        onOpenProfileSettings={() => setIsProfileSettingsOpen(true)}
        onOpenDonation={() => setIsDonationOpen(true)}
        
        // Wallet integration
        walletAddress={walletAddress}
        walletBalance={walletBalance}
        onConnectWallet={handleConnectWallet}
        onDisconnectWallet={handleDisconnectWallet}

        // Theme integration
        theme={theme}
        onToggleTheme={handleToggleTheme}

        // Language & Currency preference integrations
        language={language}
        onChangeLanguage={handleLanguageChange}
        currency={currency}
        onChangeCurrency={handleCurrencyChange}

        // Favorites/Saved section integrations
        favoritesCount={favorites.length}
        showFavoritesOnly={showFavoritesOnly}
        onToggleShowFavorites={() => {
          setShowFavoritesOnly(!showFavoritesOnly);
          showToast(!showFavoritesOnly ? 'Displaying favorites only' : 'Displaying complete catalogue', 'info');
        }}

        // Contact widget integration
        onToggleContactWidget={() => setIsContactWidgetOpen(!isContactWidgetOpen)}
      />

      {/* Main Viewport Router */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* VIEW: CATALOGUE SHOP */}
          {currentView === 'shop' && (
            <motion.div
              key="shop-view"
              id="shop-view-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >
              {/* HERO DECOR lookbook section */}
              <div className={`relative border-b text-center overflow-hidden transition-all duration-300 py-20 px-4 sm:px-6 lg:px-8 ${
                theme === 'light' 
                  ? 'bg-zinc-100/40 border-zinc-200' 
                  : 'bg-[#070707] border-neutral-900'
              }`}>
                {/* Backdrop design accent */}
                <div className="absolute inset-0 opacity-5 flex items-center justify-center pointer-events-none select-none">
                  <span className={`font-display font-extrabold text-[15rem] tracking-[0.1em] transition-colors ${
                    theme === 'light' ? 'text-zinc-400' : 'text-white'
                  }`}>
                    IFYKYK
                  </span>
                </div>

                <div className="relative max-w-3xl mx-auto space-y-6">
                  <span className={`inline-block border px-4 py-1.5 font-mono text-[9px] tracking-[0.3em] uppercase rounded-full transition-colors ${
                    theme === 'light' 
                      ? 'bg-white border-zinc-200 text-zinc-500' 
                      : 'bg-neutral-950 border-neutral-800 text-neutral-400'
                  }`}>
                    Premium Textile Agency &bull; Small-batch Drops
                  </span>
                  <h1 className={`font-display text-4xl font-extrabold tracking-tight sm:text-6xl transition-colors ${
                    theme === 'light' ? 'text-zinc-950' : 'text-white'
                  }`}>
                    IFYKYK APPAREL
                  </h1>
                  <p className={`font-sans text-xs sm:text-sm max-w-xl mx-auto leading-relaxed transition-colors ${
                    theme === 'light' ? 'text-zinc-600' : 'text-neutral-400'
                  }`}>
                    Unbranded, ultra-premium textiles forged in small-batch sequences. Focused on meticulous weight, drapery drop, and structural longevity. 
                  </p>
                  
                  {/* Clickable Filter logo & Layout Grid Toggles */}
                  <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
                    <button
                      id="filter-toggle-button"
                      onClick={() => setIsFiltersVisible(!isFiltersVisible)}
                      className={`flex items-center gap-2 px-6 py-2 border font-mono text-[9px] uppercase tracking-widest rounded-full transition-all ${
                        isFiltersVisible 
                          ? 'bg-white text-black border-white shadow-lg scale-102 font-bold' 
                          : theme === 'light'
                            ? 'bg-zinc-100 text-zinc-800 border-zinc-200 hover:bg-zinc-200'
                            : 'bg-neutral-950 text-neutral-300 border-neutral-900 hover:border-neutral-850 hover:text-white'
                      }`}
                    >
                      <Sliders className={`h-3 w-3 ${isFiltersVisible ? 'animate-pulse text-cyan-400' : 'text-neutral-500'}`} />
                      <span>{isFiltersVisible ? 'Hide Filtration Options' : 'Show Filtration Options'}</span>
                    </button>

                    <div className="flex border border-zinc-200 dark:border-neutral-900 rounded-full overflow-hidden p-0.5 bg-neutral-950/40">
                      <button
                        onClick={() => handleToggleViewMode('grid')}
                        className={`px-4 py-1.5 rounded-full font-mono text-[9px] tracking-widest uppercase transition-all flex items-center gap-1 ${
                          viewMode === 'grid'
                            ? 'bg-white text-black font-bold shadow-sm'
                            : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        <Grid className="h-3 w-3" />
                        <span>Grid</span>
                      </button>
                      <button
                        onClick={() => handleToggleViewMode('list')}
                        className={`px-4 py-1.5 rounded-full font-mono text-[9px] tracking-widest uppercase transition-all flex items-center gap-1 ${
                          viewMode === 'list'
                            ? 'bg-white text-black font-bold shadow-sm'
                            : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        <List className="h-3 w-3" />
                        <span>List</span>
                      </button>
                    </div>
                  </div>

                  <AnimatePresence>
                    {isFiltersVisible && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        {/* Category & Meticulous Filtration Buttons */}
                        <div className="pt-6 flex flex-col gap-3.5 max-w-2xl mx-auto border-t border-neutral-900/10 dark:border-neutral-900/40 mt-4">
                          {/* Row 1: Genders (all, men, women, unisex) */}
                          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2">
                            <span className={`font-mono text-[8px] uppercase tracking-[0.2em] font-bold shrink-0 ${
                              theme === 'light' ? 'text-zinc-400' : 'text-neutral-500'
                            }`}>
                              Gender Archetype
                            </span>
                            <div className="flex flex-wrap justify-center gap-1.5">
                              {(['all', 'men', 'women', 'unisex'] as const).map((gender) => (
                                <button
                                  key={gender}
                                  id={`gender-filter-${gender}`}
                                  onClick={() => setSelectedGender(gender)}
                                  className={`px-3 py-1 rounded-full font-mono text-[9px] tracking-widest uppercase border transition-colors ${
                                    selectedGender === gender
                                      ? theme === 'light' 
                                        ? 'bg-zinc-950 text-white border-zinc-950 font-bold'
                                        : 'bg-white text-black border-white font-bold'
                                      : theme === 'light'
                                        ? 'bg-white text-zinc-500 border-zinc-200 hover:border-zinc-400 hover:text-zinc-900'
                                        : 'bg-neutral-950 text-neutral-400 border-neutral-900 hover:border-neutral-700 hover:text-white'
                                  }`}
                                >
                                  {gender === 'all' ? 'All Genders' : gender}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Row 2: Apparel Classification & Custom Tags */}
                          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-neutral-900/10 dark:border-neutral-900/40 pt-3">
                            <span className={`font-mono text-[8px] uppercase tracking-[0.2em] font-bold shrink-0 ${
                              theme === 'light' ? 'text-zinc-400' : 'text-neutral-500'
                            }`}>
                              Apparel Type
                            </span>
                            <div className="flex flex-wrap justify-center gap-1.5">
                              {(['all', 'tops', 'bottoms', 'outerwear', 'accessories'] as const).map((cat) => (
                                <button
                                  key={cat}
                                  id={`cat-filter-${cat}`}
                                  onClick={() => setSelectedCategory(cat)}
                                  className={`px-3 py-1 rounded-full font-mono text-[9px] tracking-widest uppercase border transition-colors ${
                                    selectedCategory === cat
                                      ? theme === 'light'
                                        ? 'bg-zinc-950 text-white border-zinc-950 font-bold'
                                        : 'bg-white text-black border-white font-bold'
                                      : theme === 'light'
                                        ? 'bg-white text-zinc-500 border-zinc-200 hover:border-zinc-400 hover:text-zinc-900'
                                        : 'bg-neutral-950 text-neutral-400 border-neutral-900 hover:border-neutral-700 hover:text-white'
                                  }`}
                                >
                                  {cat === 'all' ? 'All Apparel' : cat}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Row 3: Special Custom Tag Filters (tank tops, crop top, pants, hats, hoodies) */}
                          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-neutral-900/10 dark:border-neutral-900/40 pt-3">
                            <span className={`font-mono text-[8px] uppercase tracking-[0.2em] font-bold shrink-0 ${
                              theme === 'light' ? 'text-zinc-400' : 'text-neutral-500'
                            }`}>
                              Meticulous Filters
                            </span>
                            <div className="flex flex-wrap justify-center gap-1.5">
                              {(['all', 'tank tops', 'crop tops', 'pants', 'hats', 'hoodies'] as const).map((tag) => (
                                <button
                                  key={tag}
                                  id={`tag-filter-${tag.replace(' ', '-')}`}
                                  onClick={() => setSelectedTag(tag)}
                                  className={`px-3 py-1 rounded-full font-mono text-[9px] tracking-widest uppercase border transition-colors ${
                                    selectedTag === tag
                                      ? theme === 'light'
                                        ? 'bg-zinc-950 text-white border-zinc-950 font-bold'
                                        : 'bg-white text-black border-white font-bold'
                                      : theme === 'light'
                                        ? 'bg-white text-zinc-500 border-zinc-200 hover:border-zinc-400 hover:text-zinc-900'
                                        : 'bg-neutral-950 text-neutral-400 border-neutral-900 hover:border-neutral-700 hover:text-white'
                                  }`}
                                >
                                  {tag === 'all' ? 'All Tags' : tag}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Product Grid Area */}
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
                {(() => {
                  const displayedProducts = showFavoritesOnly 
                    ? filteredProducts.filter(prod => favorites.includes(prod.id))
                    : filteredProducts;

                  if (displayedProducts.length === 0) {
                    return (
                      <div className={`border py-24 text-center space-y-4 ${
                        theme === 'light' ? 'bg-white border-zinc-200' : 'bg-neutral-950/40 border-neutral-900'
                      }`}>
                        <p className="font-display text-sm uppercase tracking-widest text-neutral-400 font-medium">
                          {showFavoritesOnly ? 'No saved items found' : 'No results found'}
                        </p>
                        <p className="font-sans text-xs text-neutral-600">
                          {showFavoritesOnly 
                            ? 'Tap the heart icon on any product in the catalogue to save it to your local favorites shelf.' 
                            : 'Consider adjusting your search keywords or choosing a different filter.'}
                        </p>
                        <button
                          id="reset-catalogue-filters"
                          onClick={() => {
                            setSearchTerm('');
                            setSelectedCategory('all');
                            setSelectedGender('all');
                            setSelectedTag('all');
                            setShowFavoritesOnly(false);
                          }}
                          className="border border-neutral-800 bg-neutral-950 px-4 py-2 font-mono text-[10px] tracking-widest uppercase text-white hover:bg-neutral-900"
                        >
                          Clear Filters &amp; Favorites Toggle
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div className={viewMode === 'list' 
                      ? "flex flex-col gap-6 max-w-2xl mx-auto animate-fade-in" 
                      : "grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 md:gap-y-16 pb-12 animate-fade-in"
                    }>
                      {displayedProducts.map((product, index) => (
                        <div 
                          key={product.id}
                          className={viewMode === 'list' ? "" : (index % 2 === 1 ? "md:translate-y-8" : "")}
                        >
                          <ProductCard
                            product={product}
                            onSelect={(prod) => setSelectedProduct(prod)}
                            currency={currency}
                            isFavorite={favorites.includes(product.id)}
                            onToggleFavorite={handleToggleFavorite}
                            viewMode={viewMode}
                          />
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>

            </motion.div>
          )}

          {/* VIEW: MANIFESTO */}
          {currentView === 'about' && (
            <motion.div
              key="about-view"
              id="about-view-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Manifesto />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER & LEDGERS PANEL */}
      <footer id="main-footer" className="bg-[#070707] border-t border-neutral-950 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-neutral-900 text-xs text-neutral-500">
          
          {/* Logo / Concept Column */}
          <div className="space-y-4">
            <div className="flex flex-col text-left">
              <span className="font-display text-sm font-bold tracking-[0.25em] text-white">IFYKYK APPAREL</span>
              <span className="font-mono text-[8px] tracking-[0.4em] text-neutral-500 uppercase">Textile &amp; Object Agency</span>
            </div>
            <p className="font-sans text-[11px] leading-relaxed max-w-xs text-neutral-500">
              High-end modular streetwear engineered for standard over-fits. No logos. Pure structure. Portugal looms only.
            </p>
          </div>

          {/* Navigation Links Column */}
          <div className="space-y-4">
            <h4 className="font-display text-[10px] tracking-widest uppercase font-bold text-white">Registry Resources</h4>
            <div className="flex flex-col gap-2 font-mono text-[10px]">
              <button onClick={() => setCurrentView('shop')} className="text-left hover:text-white transition-colors">Shop Collection</button>
              <button onClick={() => setCurrentView('about')} className="text-left hover:text-white transition-colors">Manifesto &amp; Garment Care</button>
              <button 
                id="crypto-donation-footer"
                onClick={() => setIsDonationOpen(true)} 
                className="text-left text-pink-500 hover:text-pink-400 flex items-center gap-1 transition-colors"
              >
                <Heart className="h-3 w-3 fill-pink-500/15" /> Crypto Donation Link
              </button>
            </div>
          </div>

          {/* Studio Contact Desk Column */}
          <div className="space-y-4">
            <h4 className="font-display text-[10px] tracking-widest uppercase font-bold text-white">Studio Contact Desk</h4>
            <div className="space-y-2 font-mono text-[10px]">
              <div className="flex justify-between border-b border-neutral-900/40 pb-1">
                <span className="text-neutral-600">Email:</span>
                <a href="mailto:Ifykyk.apparel@zohomail.com" className="text-neutral-300 font-bold hover:text-white transition-colors">Ifykyk.apparel@zohomail.com</a>
              </div>
              <div className="flex justify-between border-b border-neutral-900/40 pb-1">
                <span className="text-neutral-600">Phone:</span>
                <a href="tel:+254710248660" className="text-neutral-300 font-bold hover:text-white transition-colors">+254710248660</a>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Operations:</span>
                <span className="text-neutral-400">Nairobi &bull; All of Kenya</span>
              </div>
            </div>
          </div>

        </div>

        {/* MOCK ORDERS RECEIPT ARCHIVE LEDGER */}
        {orders.length > 0 && (
          <div className="mx-auto max-w-7xl pt-8 border-b border-neutral-900 pb-8 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Archive className="h-4 w-4 text-neutral-500" />
                <h4 className="font-display text-[11px] tracking-widest uppercase font-bold text-white">Local Orders Receipt Archive ({orders.length})</h4>
              </div>
              <button
                id="clear-history-btn"
                onClick={clearAllHistory}
                className="font-mono text-[9px] text-red-500 hover:text-red-400 underline flex items-center gap-1"
              >
                <Trash2 className="h-3.5 w-3.5" /> Wipe Local Ledger
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-neutral-950 border border-neutral-900 p-4 space-y-3 font-mono text-[10px] text-neutral-400">
                  <div className="flex justify-between border-b border-neutral-900 pb-2">
                    <span className="text-white font-semibold">Receipt #{order.id}</span>
                    <span className="text-emerald-400 uppercase font-bold">{order.status}</span>
                  </div>
                  <div className="space-y-1">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>{item.productName} (Size: {item.size}) x{item.quantity}</span>
                        <span className="text-neutral-300">{formatCurrency(item.price * item.quantity, currency)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between border-t border-neutral-900/50 pt-2 font-semibold">
                    <span>Authorized Escrow Total:</span>
                    <span className="text-white font-bold">{formatCurrency(order.total, currency)}</span>
                  </div>
                  <div className="flex flex-col gap-0.5 text-neutral-500 text-[9px]">
                    <span>Deliver to: {order.customerName} &bull; {order.address}, {order.city}</span>
                    <span>Placed on: {new Date(order.createdAt).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Meta Credits */}
        <div className="mx-auto max-w-7xl pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center font-mono text-[10px] text-neutral-600">
          <p>&copy; {new Date().getFullYear()} IFYKYK Apparel Store. Crafted with architectural honesty and premium materials.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Secure Payments</span>
            <span>Vite + React + Tailwind</span>
          </div>
        </div>
      </footer>

      {/* MODAL: PRODUCT SPECS VIEW */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        currency={currency}
      />

      {/* DRAWER: SHOPPING CART */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={(discount, promo) => {
          setCheckoutDiscount(discount);
          setCheckoutPromo(promo);
          setIsCheckoutOpen(true);
        }}
        currency={currency}
        language={language}
      />

      {/* MODAL: CHECKOUT SYSTEM */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        discountAmount={checkoutDiscount}
        promoApplied={checkoutPromo}
        onOrderSuccess={handleOrderSuccess}
        currency={currency}
        language={language}
      />

      {/* MODAL: CRYPTO DONATIONS SYSTEM */}
      <DonationModal
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
        walletAddress={walletAddress}
        walletBalance={walletBalance}
      />

      {/* MODAL: REGISTRY PROFILE & SECURITY SETTINGS */}
      <AnimatePresence>
        {isProfileSettingsOpen && (
          <ProfileSettingsModal
            isOpen={isProfileSettingsOpen}
            onClose={() => setIsProfileSettingsOpen(false)}
            user={user}
            onUpdateUser={(updatedUser) => {
              if (user) {
                const nextUser = { ...user, ...updatedUser };
                setUser(nextUser);
                localStorage.setItem('ifykyk_user_session', JSON.stringify(nextUser));
              }
            }}
            walletAddress={walletAddress}
            walletBalance={walletBalance}
            onConnectWallet={handleConnectWallet}
            onDisconnectWallet={handleDisconnectWallet}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            showToast={showToast}
          />
        )}
      </AnimatePresence>

      {/* FLOATING ACTION SUPPORT & DISPUTE RESOLUTION PORTAL */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
        
        {/* Contact panel container */}
        <AnimatePresence>
          {isContactWidgetOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className={`w-80 md:w-96 rounded-3xl border shadow-2xl p-6 pointer-events-auto flex flex-col space-y-4 backdrop-blur-md overflow-hidden ${
                theme === 'light'
                  ? 'bg-white/95 border-zinc-200 text-zinc-950'
                  : 'bg-black/95 border-neutral-900 text-white'
              }`}
            >
              {/* Green/Cyan pulse banner indicating online status */}
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </span>
                  <div>
                    <h3 className="font-display text-[11px] font-bold tracking-widest uppercase">IFYKYK Support Queue</h3>
                    <p className="font-mono text-[8px] text-cyan-400 uppercase tracking-wider">ONLINE / Responding instantly</p>
                  </div>
                </div>
                <div className="font-mono text-[8px] text-neutral-500 flex items-center gap-1 bg-neutral-950 px-2 py-0.5 rounded-full border border-neutral-900">
                  <Clock className="h-2.5 w-2.5 text-neutral-400" />
                  <span>2H SLA</span>
                </div>
              </div>

              {/* Directly Accessible Contact Options */}
              <div className="space-y-2">
                <p className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest">Direct Contacts</p>
                <div className="grid grid-cols-1 gap-2">
                  {/* Email */}
                  <div className={`p-2.5 rounded-xl border flex items-center justify-between font-mono text-[9px] ${
                    theme === 'light' ? 'bg-zinc-50 border-zinc-150' : 'bg-neutral-950/80 border-neutral-900'
                  }`}>
                    <div className="flex items-center gap-2">
                      <HelpCircle className="h-3.5 w-3.5 text-neutral-500" />
                      <div className="text-left">
                        <span className="block text-neutral-500 text-[8px] uppercase">Email Office</span>
                        <span className="text-neutral-200 font-bold block">Ifykyk.apparel@zohomail.com</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCopyContact('email', 'Ifykyk.apparel@zohomail.com')}
                      className={`p-1 rounded-lg border transition-colors ${
                        theme === 'light' ? 'hover:bg-zinc-200 border-zinc-200' : 'hover:bg-neutral-900 border-neutral-800'
                      }`}
                      title="Copy email address"
                    >
                      {isContactCopied === 'email' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-neutral-400" />
                      )}
                    </button>
                  </div>

                  {/* Phone */}
                  <div className={`p-2.5 rounded-xl border flex items-center justify-between font-mono text-[9px] ${
                    theme === 'light' ? 'bg-zinc-50 border-zinc-150' : 'bg-neutral-950/80 border-neutral-900'
                  }`}>
                    <div className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 text-neutral-500" />
                      <div className="text-left">
                        <span className="block text-neutral-500 text-[8px] uppercase">Phone Hotline</span>
                        <span className="text-neutral-200 font-bold block">+254 710 248660</span>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <a
                        href="tel:+254710248660"
                        className={`p-1 rounded-lg border transition-colors flex items-center justify-center ${
                          theme === 'light' ? 'hover:bg-zinc-200 border-zinc-200' : 'hover:bg-neutral-900 border-neutral-800'
                        }`}
                        title="Call Hotline"
                      >
                        <Phone className="h-3.5 w-3.5 text-cyan-400" />
                      </a>
                      <button
                        onClick={() => handleCopyContact('phone', '+254710248660')}
                        className={`p-1 rounded-lg border transition-colors ${
                          theme === 'light' ? 'hover:bg-zinc-200 border-zinc-200' : 'hover:bg-neutral-900 border-neutral-800'
                        }`}
                        title="Copy phone number"
                      >
                        {isContactCopied === 'phone' ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-neutral-400" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fast Dispute & Sizing Resolution Form */}
              <div className="space-y-2 border-t border-neutral-900 pt-3">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest">Nairobi Free Shipping & Dispute Process</p>
                </div>
                <p className="font-sans text-[10px] text-neutral-400 leading-normal text-left">
                  Free courier deliveries within Nairobi County. Dispatched same-day. If you experience transit delays or sizing mismatches, open a resolution ticket below.
                </p>

                {contactSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 rounded-xl border border-emerald-900 bg-emerald-950/25 space-y-2 text-center"
                  >
                    <CheckCircle className="h-7 w-7 text-emerald-400 mx-auto animate-bounce" />
                    <h4 className="font-display text-[10px] font-bold tracking-widest text-emerald-400 uppercase">LEDGER INQUIRY FILED</h4>
                    <p className="font-mono text-[9px] text-neutral-400 leading-normal">
                      Ticket <strong className="text-white">#IF-{Math.floor(1000 + Math.random() * 9000)}</strong> has been registered. Our Nairobi warehouse dispatch will resolve this within 2 hours.
                    </p>
                    <button
                      onClick={() => setContactSubmitted(false)}
                      className="font-mono text-[9px] text-neutral-500 hover:text-white underline uppercase tracking-widest"
                    >
                      File Another Ticket
                    </button>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!contactMessage.trim()) return;
                      setContactSubmitted(true);
                      setContactMessage('');
                    }}
                    className="space-y-3 pt-1.5 text-left"
                  >
                    <div className="space-y-1 text-left">
                      <label className="block font-mono text-[7px] text-neutral-500 uppercase tracking-wider">Resolution Subject</label>
                      <select
                        value={contactSubject}
                        onChange={(e) => setContactSubject(e.target.value)}
                        className={`w-full p-2 rounded-xl font-mono text-[9px] border focus:outline-none focus:ring-1 focus:ring-cyan-500 ${
                          theme === 'light' ? 'bg-zinc-50 border-zinc-200 text-zinc-900' : 'bg-neutral-950 border-neutral-900 text-white'
                        }`}
                      >
                        <option value="sizing">Sizing Swap resolution (Nairobi Courier)</option>
                        <option value="dispute">Transaction / Payment Escrow Dispute</option>
                        <option value="embroidery">Custom Embroidery / VIP Sequence Drop</option>
                        <option value="other">General Operational Question</option>
                      </select>
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="block font-mono text-[7px] text-neutral-500 uppercase tracking-wider">Resolution Details</label>
                      <textarea
                        required
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Please detail your sizing, order ID, or transaction details..."
                        rows={3}
                        className={`w-full p-2.5 rounded-xl font-sans text-[10px] border focus:outline-none focus:ring-1 focus:ring-cyan-500 resize-none ${
                          theme === 'light' ? 'bg-zinc-50 border-zinc-200 text-zinc-900' : 'bg-neutral-950 border-neutral-900 text-white'
                        }`}
                      />
                    </div>

                    <button
                      type="submit"
                      className={`w-full py-2 rounded-full font-mono text-[9px] tracking-widest uppercase font-bold text-center transition-all flex items-center justify-center gap-1.5 ${
                        theme === 'light' ? 'bg-zinc-950 text-white hover:bg-zinc-800' : 'bg-white text-black hover:bg-zinc-200'
                      }`}
                    >
                      <Send className="h-3 w-3" />
                      <span>Submit Resolution Ticket</span>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FLOATING ACTION TRIGGER BUTTON */}
        <button
          id="floating-contact-trigger-btn"
          onClick={() => setIsContactWidgetOpen(!isContactWidgetOpen)}
          className={`flex h-12 w-12 items-center justify-center rounded-full shadow-2xl border transition-all scale-100 hover:scale-105 active:scale-95 pointer-events-auto ${
            isContactWidgetOpen
              ? 'bg-neutral-950 border-neutral-800 text-white'
              : theme === 'light'
                ? 'bg-zinc-950 border-zinc-950 text-white hover:bg-zinc-800'
                : 'bg-white border-white text-black hover:bg-neutral-200'
          }`}
          title="Contact Help & Dispute resolution desk"
        >
          {isContactWidgetOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <MessageSquare className="h-5 w-5 text-cyan-400" />
          )}
        </button>
      </div>

      {/* PERSISTENT FLOATING HOME BUTTON */}
      <button
        id="persistent-floating-home-btn"
        onClick={handleGoHome}
        className={`fixed bottom-6 left-6 z-[150] flex h-12 w-12 items-center justify-center rounded-full shadow-2xl border transition-all scale-100 hover:scale-105 active:scale-95 pointer-events-auto ${
          theme === 'light'
            ? 'bg-zinc-950 border-zinc-950 text-white hover:bg-zinc-800'
            : 'bg-white border-white text-black hover:bg-neutral-200'
        }`}
        title="Go to Homepage"
      >
        <Home className="h-5 w-5" />
      </button>

    </div>
  );
}
