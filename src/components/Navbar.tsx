import { useState } from 'react';
import { 
  ShoppingBag, Search, Sparkles, Users, Menu, X, 
  Heart, Wallet, LogOut, User, Sun, Moon, Settings, HelpCircle
} from 'lucide-react';
import { CartItem } from '../types';
import { TRANSLATIONS } from '../lib/translations';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onNavigate: (view: 'shop' | 'vip' | 'about') => void;
  currentView: 'shop' | 'vip' | 'about';
  searchTerm: string;
  onSearchChange: (term: string) => void;
  
  // Authentication states
  user: { email: string; name: string; authMethod: 'google' | 'passkey' | 'email' | 'guest' } | null;
  onSignOut: () => void;
  onOpenProfileSettings: () => void;
  
  // Donation trigger
  onOpenDonation: () => void;
  
  // Wallet states
  walletAddress: string | null;
  walletBalance: string | null;
  onConnectWallet: () => void;
  onDisconnectWallet: () => void;

  // Theme states
  theme: 'dark' | 'light';
  onToggleTheme: () => void;

  // Language & Currency preference integrations
  language: 'en' | 'sw' | 'pt';
  onChangeLanguage: (lang: 'en' | 'sw' | 'pt') => void;
  currency: 'USD' | 'KSh' | 'EUR';
  onChangeCurrency: (curr: 'USD' | 'KSh' | 'EUR') => void;

  // Favorites/Saved section integrations
  favoritesCount: number;
  showFavoritesOnly: boolean;
  onToggleShowFavorites: () => void;
  
  // Contact widget integration
  onToggleContactWidget: () => void;
}

export default function Navbar({
  cart,
  onOpenCart,
  onNavigate,
  currentView,
  searchTerm,
  onSearchChange,
  user,
  onSignOut,
  onOpenProfileSettings,
  onOpenDonation,
  walletAddress,
  walletBalance,
  onConnectWallet,
  onDisconnectWallet,
  theme,
  onToggleTheme,
  language,
  onChangeLanguage,
  currency,
  onChangeCurrency,
  favoritesCount,
  showFavoritesOnly,
  onToggleShowFavorites,
  onToggleContactWidget,
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const getAbbreviatedAddress = (addr: string) => {
    return `${addr.slice(0, 5)}...${addr.slice(-4)}`;
  };

  // Theme styles
  const isLight = theme === 'light';
  const navBg = isLight 
    ? 'bg-white/80 border-zinc-200/60 shadow-md text-neutral-900' 
    : 'bg-[#070707]/80 border-neutral-800/80 shadow-2xl text-white';
  const inputBg = isLight 
    ? 'bg-zinc-100 border-zinc-200 text-zinc-950 placeholder-zinc-400 focus:border-zinc-400' 
    : 'bg-neutral-950 border-neutral-900 text-white placeholder-neutral-600 focus:border-neutral-700';
  const btnSecBg = isLight 
    ? 'bg-zinc-100 border-zinc-200 text-zinc-800 hover:bg-zinc-200/80' 
    : 'bg-neutral-950 border-neutral-900 text-neutral-300 hover:bg-neutral-900';

  return (
    <header 
      id="main-header" 
      className="sticky top-0 z-[100] mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-4 pb-2 transition-all duration-300"
    >
      <div className={`flex h-16 items-center justify-between px-6 rounded-full border backdrop-blur-md transition-all duration-300 ${navBg}`}>
        
        {/* Left: Branding */}
        <div className="flex items-center gap-6">
          <button
            id="brand-logo-btn"
            onClick={() => {
              onSignOut();
              setIsMobileMenuOpen(false);
            }}
            className="group flex flex-col text-left transition-transform hover:scale-[1.01]"
          >
            <span className={`font-display text-base font-extrabold tracking-[0.25em] transition-colors ${isLight ? 'text-zinc-950 group-hover:text-zinc-700' : 'text-white group-hover:text-neutral-300'}`}>
              IFYKYK
            </span>
            <span className={`font-mono text-[8px] tracking-[0.4em] uppercase ${isLight ? 'text-zinc-400' : 'text-neutral-500'}`}>
              ifykyk.apparel
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-5">
            <button
              id="nav-shop-btn"
              onClick={() => onNavigate('shop')}
              className={`font-display text-[9px] tracking-widest uppercase transition-all hover:text-amber-500 ${
                currentView === 'shop' 
                  ? `${isLight ? 'text-zinc-950 font-bold border-b-2 border-zinc-950' : 'text-white font-bold border-b-2 border-white'} pb-0.5` 
                  : `${isLight ? 'text-zinc-500' : 'text-neutral-400'}`
              }`}
            >
              {t.collection}
            </button>

            <button
              id="nav-about-btn"
              onClick={() => onNavigate('about')}
              className={`font-display text-[9px] tracking-widest uppercase transition-all hover:text-amber-500 ${
                currentView === 'about' 
                  ? `${isLight ? 'text-zinc-950 font-bold border-b-2 border-zinc-950' : 'text-white font-bold border-b-2 border-white'} pb-0.5` 
                  : `${isLight ? 'text-zinc-500' : 'text-neutral-400'}`
              }`}
            >
              {t.manifesto}
            </button>
          </nav>
        </div>

        {/* Center: Search Bar (Desktop) */}
        {currentView === 'shop' && (
          <div className="hidden lg:block relative w-48 xl:w-64">
            <input
              id="desktop-search-input"
              type="text"
              placeholder={t.search_placeholder}
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className={`w-full rounded-full px-4 py-1.5 pl-9 text-[10px] font-mono transition-colors focus:outline-none ${inputBg}`}
            />
            <Search className={`absolute left-3 top-2.5 h-3.5 w-3.5 ${isLight ? 'text-zinc-400' : 'text-neutral-600'}`} />
            {searchTerm && (
              <button
                id="clear-search-btn"
                onClick={() => onSearchChange('')}
                className={`absolute right-3 top-2 text-[9px] font-mono ${isLight ? 'text-zinc-400' : 'text-neutral-500'}`}
              >
                esc
              </button>
            )}
          </div>
        )}

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          
          {/* Language Switcher */}
          <select
            id="lang-selector"
            value={language}
            onChange={(e) => onChangeLanguage(e.target.value as any)}
            className={`px-1.5 py-1 text-[9px] font-mono rounded-full border cursor-pointer focus:outline-none transition-colors max-w-[55px] ${
              isLight 
                ? 'bg-zinc-100 border-zinc-200 text-zinc-800' 
                : 'bg-neutral-950 border-neutral-900 text-neutral-300'
            }`}
            title="Choose Language Option"
          >
            <option value="en" className="bg-black text-white">EN</option>
            <option value="sw" className="bg-black text-white">SW</option>
            <option value="pt" className="bg-black text-white">PT</option>
          </select>

          {/* Currency Selector */}
          <select
            id="currency-selector"
            value={currency}
            onChange={(e) => onChangeCurrency(e.target.value as any)}
            className={`px-1.5 py-1 text-[9px] font-mono rounded-full border cursor-pointer focus:outline-none transition-colors max-w-[65px] ${
              isLight 
                ? 'bg-zinc-100 border-zinc-200 text-zinc-800' 
                : 'bg-neutral-950 border-neutral-900 text-neutral-300'
            }`}
            title="Choose Currency"
          >
            <option value="KSh" className="bg-black text-white">KSh</option>
            <option value="USD" className="bg-black text-white">USD</option>
            <option value="EUR" className="bg-black text-white">EUR</option>
          </select>

          {/* Light/Dark Mode Switcher */}
          <button
            id="theme-toggle-btn"
            onClick={onToggleTheme}
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${isLight ? 'bg-zinc-100 border-zinc-200 text-zinc-800 hover:bg-zinc-200' : 'bg-neutral-950 border-neutral-900 text-neutral-300 hover:bg-neutral-900'}`}
            title={`Switch to ${isLight ? 'Dark' : 'Light'} Mode`}
          >
            {isLight ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5 text-amber-400" />}
          </button>

          {/* Crypto Donation Trigger */}
          <button
            id="nav-donation-btn"
            onClick={onOpenDonation}
            className={`hidden sm:flex items-center gap-1 border px-2.5 py-1.5 font-mono text-[9px] tracking-widest uppercase transition-colors rounded-full ${
              isLight 
                ? 'bg-rose-50 border-rose-100 text-rose-600 hover:bg-rose-100' 
                : 'bg-neutral-950 border-neutral-900 text-pink-400 hover:text-pink-300'
            }`}
          >
            <Heart className="h-3 w-3 text-pink-500 animate-pulse fill-pink-500/20" />
            Donate
          </button>

          {/* Crypto Wallet Connector */}
          <button
            id="nav-wallet-btn"
            onClick={walletAddress ? onDisconnectWallet : onConnectWallet}
            className={`hidden sm:flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[9px] tracking-widest uppercase transition-colors rounded-full ${
              walletAddress 
                ? 'bg-emerald-950/20 border-emerald-900 text-emerald-400 hover:bg-red-950/20 hover:border-red-900 hover:text-red-400' 
                : btnSecBg
            }`}
            title={walletAddress ? `Disconnect ${walletAddress}` : 'Connect Crypto Wallet'}
          >
            <Wallet className={`h-3 w-3 ${walletAddress ? 'text-emerald-400' : 'text-neutral-500'}`} />
            <span>
              {walletAddress 
                ? `${walletBalance} ETH` 
                : 'Wallet'}
            </span>
          </button>

          {/* User Profile Settings Trigger */}
          {user && (
            <button
              id="nav-profile-settings-btn"
              onClick={onOpenProfileSettings}
              className={`hidden sm:flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[9px] rounded-full transition-all ${btnSecBg}`}
              title="Registry Profile Settings"
            >
              <User className="h-3 w-3 text-neutral-400" />
              <span className="truncate max-w-[60px]">{user.name}</span>
              <Settings className="h-3 w-3 ml-0.5 text-neutral-500 animate-spin-slow" />
            </button>
          )}

          {/* Help Desk Contact Trigger */}
          <button
            id="nav-contact-widget-btn"
            onClick={onToggleContactWidget}
            className={`hidden md:flex items-center gap-1.5 h-8 px-3 rounded-full border transition-all ${btnSecBg}`}
            title="Contact Apparel Help Desk"
          >
            <HelpCircle className="h-3.5 w-3.5 text-cyan-400" />
            <span className="font-mono text-[8px] uppercase tracking-wider">Help Desk</span>
          </button>

          {/* Favorites Heart Toggle Button */}
          <button
            id="favorites-toggle-btn"
            onClick={onToggleShowFavorites}
            className={`relative flex items-center gap-1.5 h-8 px-2 md:px-3 md:w-auto items-center justify-center rounded-full border transition-all ${
              showFavoritesOnly
                ? 'bg-rose-500 border-rose-500 text-white animate-pulse'
                : isLight 
                  ? 'bg-zinc-100 border-zinc-200 text-zinc-800 hover:bg-zinc-200' 
                  : 'bg-neutral-950 border-neutral-900 text-neutral-300 hover:bg-neutral-900'
            }`}
            title={showFavoritesOnly ? t.collection : t.saved_pieces}
          >
            <Heart className={`h-3.5 w-3.5 ${showFavoritesOnly ? 'fill-white text-white' : 'text-rose-500'}`} />
            <span className="hidden md:inline font-mono text-[8px] uppercase tracking-wider">
              {showFavoritesOnly ? 'Show All' : `Saved (${favoritesCount})`}
            </span>
            {favoritesCount > 0 && !showFavoritesOnly && (
              <span className="md:hidden absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full text-[8px] font-mono font-bold bg-rose-600 text-white">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* Cart Trigger */}
          <button
            id="cart-trigger-btn"
            onClick={onOpenCart}
            className={`relative flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
              isLight ? 'bg-zinc-950 border-zinc-950 text-white hover:bg-zinc-800' : 'bg-white border-white text-black hover:bg-neutral-200'
            }`}
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {totalItems > 0 && (
              <span className={`absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-mono font-bold ring-1 animate-scale-in ${
                isLight ? 'bg-white text-black ring-zinc-250' : 'bg-black text-white ring-white'
              }`}>
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`flex h-8 w-8 items-center justify-center rounded-full border md:hidden transition-colors ${btnSecBg}`}
          >
            {isMobileMenuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={`md:hidden mt-2 border rounded-3xl p-5 space-y-4 animate-fade-in shadow-xl backdrop-blur-md ${isLight ? 'bg-white/95 border-zinc-200 text-zinc-950' : 'bg-neutral-950/95 border-neutral-900 text-white'}`}>
          {/* Mobile Search */}
          {currentView === 'shop' && (
            <div className="relative">
              <input
                id="mobile-search-input"
                type="text"
                placeholder={t.search_placeholder}
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className={`w-full rounded-full px-4 py-2 pl-9 text-xs font-mono focus:outline-none ${inputBg}`}
              />
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-neutral-600" />
            </div>
          )}

          <div className="flex flex-col gap-2.5 font-mono text-xs">
            <button
              id="mobile-nav-collection"
              onClick={() => {
                onNavigate('shop');
                setIsMobileMenuOpen(false);
              }}
              className={`text-left py-1 tracking-widest uppercase pl-2 border-l-2 ${
                currentView === 'shop' 
                  ? `${isLight ? 'border-zinc-950 text-zinc-950 font-bold' : 'border-white text-white font-bold'}` 
                  : 'border-transparent text-neutral-500'
              }`}
            >
              {t.collection}
            </button>

            <button
              id="mobile-nav-manifesto"
              onClick={() => {
                onNavigate('about');
                setIsMobileMenuOpen(false);
              }}
              className={`text-left py-1 tracking-widest uppercase pl-2 border-l-2 ${
                currentView === 'about' 
                  ? `${isLight ? 'border-zinc-950 text-zinc-950 font-bold' : 'border-white text-white font-bold'}` 
                  : 'border-transparent text-neutral-500'
              }`}
            >
              {t.manifesto}
            </button>

            {/* Mobile Wallet Connector */}
            <button
              id="mobile-wallet-btn"
              onClick={() => {
                walletAddress ? onDisconnectWallet() : onConnectWallet();
                setIsMobileMenuOpen(false);
              }}
              className={`flex w-full items-center justify-between border rounded-full px-4 py-2 uppercase tracking-widest text-[9px] ${btnSecBg}`}
            >
              <span className="flex items-center gap-1.5">
                <Wallet className="h-3.5 w-3.5 text-neutral-400" />
                Crypto Wallet
              </span>
              <span className={walletAddress ? 'text-emerald-400 font-bold' : 'text-neutral-500'}>
                {walletAddress ? getAbbreviatedAddress(walletAddress) : 'LINK'}
              </span>
            </button>

            {/* Mobile Donation Trigger */}
            <button
              id="mobile-donation-btn"
              onClick={() => {
                onOpenDonation();
                setIsMobileMenuOpen(false);
              }}
              className={`flex w-full items-center gap-1.5 border rounded-full px-4 py-2 uppercase tracking-widest text-[9px] ${
                isLight ? 'bg-rose-50 border-rose-100 text-rose-600' : 'bg-neutral-950 border-neutral-900 text-pink-400'
              }`}
            >
              <Heart className="h-3.5 w-3.5 text-pink-500 animate-pulse fill-pink-500/10" />
              Crypto Donation Link
            </button>

            {user && (
              <button
                id="mobile-profile-settings-btn"
                onClick={() => {
                  onOpenProfileSettings();
                  setIsMobileMenuOpen(false);
                }}
                className={`flex w-full items-center justify-between border rounded-full px-4 py-2 uppercase tracking-widest text-[9px] ${btnSecBg}`}
              >
                <span className="flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-neutral-400" />
                  Patron: {user.name}
                </span>
                <span className="text-violet-400 font-bold">SETTINGS &rarr;</span>
              </button>
            )}

            {user && (
              <button
                id="mobile-signout-btn"
                onClick={() => {
                  onSignOut();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full text-center py-2 uppercase tracking-widest text-[9px] text-red-500 font-bold hover:underline"
              >
                Sign Out of system
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
