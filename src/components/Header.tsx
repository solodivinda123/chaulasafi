import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { ShoppingCart, User as UserIcon, Search, AlignJustify, X, Phone, Globe, Trash2, ShieldAlert, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const {
    currentUser,
    cart,
    openAuthModal,
    logout,
    route,
    setRoute,
    setSearchQuery,
    searchQuery,
    updateCartQuantity,
    removeFromCart,
    checkoutWhatsApp,
    setSelectedCategory,
    language,
    setLanguage,
    t
  } = useApp();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRoute('products');
  };

  const handleNavClick = (newRoute: string) => {
    setRoute(newRoute);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-55 w-full bg-m-dark text-white shadow-md border-b-2 border-m-gold">
      {/* Top Banner */}
      <div className="bg-m-dark-green text-white py-2 px-4 text-xs font-medium flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <span className="bg-m-gold text-m-dark px-2 py-0.5 rounded-sm font-semibold text-[10px]">PREMIUM B2B</span>
          <span>{t("Marché Agroalimentaire n°1 en RDC (Gros, Hôtels, Mines, Cantines)", "No. 1 Agri-food Market in DRC (Wholesale, Hotels, Mines, Canteens)")}</span>
        </div>
        <div className="hidden md:flex items-center space-x-4">
          <a href="tel:+243831700110" className="hover:text-m-gold transition flex items-center space-x-1">
            <Phone className="w-3.5 h-3.5 text-m-gold" />
            <span>Support: +243 831 700 110</span>
          </a>
          <span className="flex items-center space-x-1">
            <Globe className="w-3.5 h-3.5 text-m-gold" />
            <span>Kinshasa • Lubumbashi • Goma</span>
          </span>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between gap-1.5 sm:gap-2">
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="cursor-pointer flex items-center space-x-2 sm:space-x-3 group shrink-0"
          id="header-brand-logo"
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-m-green rounded-lg overflow-hidden flex items-center justify-center transition group-hover:scale-105 shadow-md shrink-0">
            <img 
              src="https://equal-amaranth-sjzelaab.edgeone.app/308965532_180455404508038_383325597293230718_n.jpg" 
              alt="CHAKULA SAFI MASHAMBA Logo" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h1 className="text-sm sm:text-base md:text-xl font-extrabold tracking-tight text-white leading-tight">
              CHAKULA SAFI
            </h1>
            <p className="text-[8px] sm:text-[10px] md:text-xs font-bold tracking-[0.2em] sm:tracking-[0.25em] text-m-gold italic leading-none">
              MASHAMBA
            </p>
          </div>
        </div>

        {/* Central Search bar */}
        <form 
          onSubmit={handleSearchSubmit} 
          className="hidden md:flex flex-1 max-w-lg mx-8 relative"
          id="header-search-form"
        >
          <div className="relative w-full">
            <input
              type="text"
              placeholder={t("Rechercher bœuf d'Ituri, tilapia frais, farine de soja...", "Search Ituri beef, fresh tilapia, soy flour...")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-white/10 text-white border border-white/20 rounded-full focus:outline-none focus:border-m-green focus:bg-white/20 transition placeholder-gray-400"
            />
            <Search className="absolute left-3.5 top-2.5 w-4.5 h-4.5 text-gray-400" />
          </div>
          <button 
            type="submit" 
            className="absolute right-1 top-1 bg-m-gold hover:bg-m-gold/90 text-m-dark px-4 py-1.5 rounded-full text-xs font-semibold transition"
          >
            {t("Chercher", "Search")}
          </button>
        </form>

        {/* Action Buttons */}
        <div className="flex items-center space-x-1.5 sm:space-x-2 md:space-x-4 shrink-0">
          <button
            onClick={() => {
              setSelectedCategory(null);
              setRoute('products');
            }}
            className="md:hidden p-1.5 text-white hover:text-m-green border border-white/15 rounded-full bg-white/5 transition"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* User Auth Portal details */}
          <div className="relative group">
            {currentUser ? (
              <div className="flex items-center space-x-1 sm:space-x-2">
                <button
                  onClick={() => handleNavClick('dashboard')}
                  className="flex items-center space-x-1.5 bg-white/10 border border-white/10 rounded-full py-1 px-2 hover:bg-white/20 transition text-xs sm:text-sm font-medium"
                >
                  <img
                    src={currentUser.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"}
                    alt={currentUser.name}
                    className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover border border-m-green"
                    referrerPolicy="no-referrer"
                  />
                  <span className="hidden lg:inline text-xs text-white truncate max-w-[110px]">
                    {currentUser.name.split(' ')[0]}
                  </span>
                  <span className="text-[8px] bg-m-green text-white px-2 py-0.5 rounded-full uppercase leading-none font-bold">
                    {currentUser.accountType}
                  </span>
                </button>
                <button
                  onClick={logout}
                  className="hidden lg:block text-xs text-red-400 hover:underline px-1 py-1"
                >
                  {t("Déconnection", "Logout")}
                </button>
              </div>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="flex items-center space-x-1 bg-m-green hover:bg-m-dark-green text-white rounded-full py-1.5 px-2.5 sm:py-2 sm:px-4 shadow-sm transition text-xs font-bold font-display"
                id="header-login-btn"
              >
                <UserIcon className="w-3.5 h-3.5 sm:w-4 h-4" />
                <span className="hidden sm:inline">{t("Connexion", "Login")}</span>
              </button>
            )}
          </div>

          {/* Cart Icon Drawer Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-1.5 sm:p-2.5 bg-white/10 hover:bg-white/20 border border-white/25 rounded-full text-white transition"
            id="header-cart-btn"
          >
            <ShoppingCart className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-m-gold" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-m-green text-white font-extrabold text-[8px] sm:text-[10px] w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center border border-m-dark animate-bounce">
                {cartItemsCount}
              </span>
            )}
          </button>

          {/* New Language Selector Logo & Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsLanguageOpen(!isLanguageOpen)}
              className="flex items-center space-x-1.5 py-1.5 px-1.5 sm:py-2 sm:px-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white text-[11px] sm:text-xs font-bold transition focus:outline-none cursor-pointer"
              title={t("Langue active : Français", "Active language: English")}
              id="header-language-btn"
            >
              {language === 'fr' ? (
                <>
                  {/* French flag */}
                  <span className="flex h-3 w-4.5 sm:h-3.5 sm:w-5 relative rounded-sm overflow-hidden border border-white/20 shrink-0">
                    <span className="w-1/3 bg-[#0055A5]" />
                    <span className="w-1/3 bg-white" />
                    <span className="w-1/3 bg-[#EF4135]" />
                  </span>
                  <span className="hidden sm:inline">Français</span>
                  <span className="text-[9px] sm:text-[10px] text-m-gold font-extrabold">FR</span>
                </>
              ) : (
                <>
                  {/* English flag */}
                  <span className="flex h-3 w-4.5 sm:h-3.5 sm:w-5 relative rounded-sm overflow-hidden border border-white/20 shrink-0">
                    <span className="w-1/3 bg-[#00247D]" />
                    <span className="w-1/3 bg-white" />
                    <span className="w-1/3 bg-[#CF142B]" />
                  </span>
                  <span className="hidden sm:inline">English</span>
                  <span className="text-[9px] sm:text-[10px] text-m-gold font-extrabold">EN</span>
                </>
              )}
            </button>
            <AnimatePresence>
              {isLanguageOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-50 text-m-dark text-left"
                >
                  <p className="px-4 py-1.5 text-[9px] font-black uppercase tracking-wider text-gray-400">
                    Langue du site / Language
                  </p>
                  <button
                    className="w-full text-left px-4 py-2 text-xs font-semibold flex items-center justify-between hover:bg-gray-50 transition cursor-pointer"
                    onClick={() => {
                      setLanguage('fr');
                      setIsLanguageOpen(false);
                    }}
                  >
                    <span className="flex items-center space-x-2">
                      <span className="flex h-3 w-4.5 relative rounded-sm overflow-hidden border border-gray-200">
                        <span className="w-1/3 bg-[#0055A5]" />
                        <span className="w-1/3 bg-white" />
                        <span className="w-1/3 bg-[#EF4135]" />
                      </span>
                      <span className={language === 'fr' ? 'text-m-green font-bold' : 'text-gray-700'}>Français</span>
                    </span>
                    {language === 'fr' && <span className="w-2 h-2 rounded-full bg-m-green" />}
                  </button>
                  <button
                    className="w-full text-left px-4 py-2 text-xs font-semibold flex items-center justify-between hover:bg-gray-50 transition cursor-pointer"
                    onClick={() => {
                      setLanguage('en');
                      setIsLanguageOpen(false);
                    }}
                  >
                    <span className="flex items-center space-x-2">
                      <span className="flex h-3 w-4.5 relative rounded-sm overflow-hidden border border-gray-200">
                        <span className="w-1/3 bg-[#00247D]" />
                        <span className="w-1/3 bg-white" />
                        <span className="w-1/3 bg-[#CF142B]" />
                      </span>
                      <span className={language === 'en' ? 'text-m-green font-bold' : 'text-gray-700'}>English</span>
                    </span>
                    {language === 'en' && <span className="w-2 h-2 rounded-full bg-m-green" />}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Global Alert Notification Toast Launcher (Simulated) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 text-white hover:text-m-green border border-white/20 rounded-full bg-white/5 transition flex items-center justify-center shrink-0"
            id="mobile-menu-hamburger-btn"
          >
            {isMobileMenuOpen ? (
              <X className="w-4.5 h-4.5 text-m-gold" />
            ) : (
              <AlignJustify className="w-4.5 h-4.5 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Nav Row (Maison, Produits, Catégories, Tombola éclair, À propos, Contact, Suivre la commande) */}
      <nav className={`bg-m-dark/95 border-t border-white/10 py-3 ${isMobileMenuOpen ? 'block' : 'hidden md:block'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
          <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-6">
            <button
              onClick={() => handleNavClick('home')}
              className={`text-left text-sm font-semibold tracking-wide font-display transition uppercase ${
                route === 'home' ? 'text-m-gold underline decoration-2 underline-offset-4' : 'text-gray-300 hover:text-m-gold'
              }`}
            >
              {t("Maison", "Home")}
            </button>
            <button
              onClick={() => {
                setSelectedCategory(null);
                handleNavClick('products');
              }}
              className={`text-left text-sm font-semibold tracking-wide font-display transition uppercase ${
                route === 'products' ? 'text-m-gold underline decoration-2 underline-offset-4' : 'text-gray-300 hover:text-m-gold'
              }`}
            >
              {t("Produits", "Products")}
            </button>
            <button
              onClick={() => {
                setRoute('home');
                setTimeout(() => {
                  document.getElementById('shop-by-category-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
                setIsMobileMenuOpen(false);
              }}
              className="text-left text-sm font-semibold tracking-wide font-display transition uppercase text-gray-300 hover:text-m-gold"
            >
              {t("Catégories", "Categories")}
            </button>
            <button
              onClick={() => handleNavClick('tombola')}
              className={`text-left text-sm font-semibold tracking-wide font-display transition uppercase flex items-center space-x-1 ${
                route === 'tombola' ? 'text-m-gold underline decoration-2 underline-offset-4' : 'text-gray-300 hover:text-m-gold'
              }`}
            >
              <Award className="w-4 h-4 text-m-gold inline" />
              <span>{t("Tombola Éclair", "Flash Raffle")}</span>
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`text-left text-sm font-semibold tracking-wide font-display transition uppercase ${
                route === 'about' ? 'text-m-gold underline decoration-2 underline-offset-4' : 'text-gray-300 hover:text-m-gold'
              }`}
            >
              {t("À Propos", "About")}
            </button>
            <button
              onClick={() => {
                setRoute('home');
                setTimeout(() => {
                  document.getElementById('footer-brand-contact')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
                setIsMobileMenuOpen(false);
              }}
              className="text-left text-sm font-semibold tracking-wide font-display transition uppercase text-gray-300 hover:text-m-gold"
            >
              {t("Contact", "Contact")}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-3 md:pt-0 border-t border-white/10 md:border-t-0">
            <button
              onClick={() => {
                if (!currentUser) {
                  openAuthModal('login');
                } else {
                  handleNavClick('dashboard');
                }
              }}
              className="text-xs bg-m-gold/20 text-m-gold font-bold py-1 px-3 rounded-full hover:bg-m-gold/30 transition"
            >
              {t("Suivre ma commande", "Track order")}
            </button>
            {currentUser && (
              <button
                onClick={() => handleNavClick('dashboard')}
                className="text-xs bg-m-green/20 text-m-light-green font-bold py-1 px-3 rounded-full hover:bg-m-green/30 transition flex items-center space-x-1"
              >
                <span>{t("Tableau de Bord", "Dashboard")}</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Cart Slider Overlay & Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-100"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-110 flex flex-col h-full"
              id="header-cart-panel"
            >
              {/* Header */}
              <div className="p-4 md:p-6 border-b border-gray-100 flex items-center justify-between bg-m-dark-green text-white">
                <div className="flex items-center space-x-2">
                  <ShoppingCart className="w-5 h-5 text-m-gold" />
                  <h3 className="font-bold text-lg font-display">{t("Votre Panier de Gros", "Your Wholesale Cart")}</h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 hover:bg-white/10 rounded-full transition"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                    <div className="bg-gray-100 p-4 rounded-full text-gray-400">
                      <ShoppingCart className="w-12 h-12" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-700">{t("Votre panier est vide", "Your cart is empty")}</p>
                      <p className="text-xs text-gray-400 mt-1 max-w-xs">
                        {t("Naviguez à travers nos collections agroalimentaires pour commander des lots en gros.", "Browse through our agrifood collections to order wholesale batches.")}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        setRoute('products');
                      }}
                      className="bg-m-green hover:bg-m-dark-green text-white px-6 py-2.5 rounded-full font-bold text-xs shadow-md transition"
                    >
                      {t("Voir les Produits de Gros", "View Wholesale Products")}
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div 
                      key={item.product.id} 
                      className="flex items-start space-x-4 p-3 border border-gray-100 rounded-xl hover:shadow-sm transition"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-lg border border-gray-100"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-xs text-m-dark truncate line-clamp-2">
                          {item.product.name}
                        </h4>
                        <p className="text-[10px] text-gray-400 mt-0.5 font-medium">
                          {t("Fourni par", "Provided by")}: {item.product.vendorName}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <p className="font-bold text-sm text-m-dark-green">
                            {(item.product.price * item.quantity).toFixed(2)} USD
                            <span className="text-[10px] text-gray-400 font-normal block">
                              ({item.product.price} USD / {t("l'unité", "unit")})
                            </span>
                          </p>

                          {/* Quantities adjuster */}
                          <div className="flex items-center space-x-2 border border-gray-200 rounded-lg overflow-hidden">
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                              className="px-2 py-1 bg-gray-50 hover:bg-gray-100 text-xs font-bold"
                            >
                              -
                            </button>
                            <span className="text-xs font-bold w-6 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                              className="px-2 py-1 bg-gray-50 hover:bg-gray-100 text-xs font-bold"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-1.5 text-gray-400 hover:text-red-500 rounded-full transition hover:bg-red-50"
                      >
                        <Trash2 className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Checkout Actions */}
              {cart.length > 0 && (
                <div className="p-4 md:p-6 border-t border-gray-100 bg-gray-50 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500 font-medium">{t("Sous-total (de Gros) :", "Wholesale Subtotal:")}</span>
                    <span className="text-xl font-bold font-display text-m-dark-green">
                      {cartTotal.toFixed(2)} USD
                    </span>
                  </div>

                  {!currentUser && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start space-x-2 text-xs text-amber-800 text-left">
                      <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>{t("Attention :", "Warning:")}</strong> {t("Vous n'êtes pas connecté. Votre commande sera passée en mode Anonyme sur WhatsApp. Connectez-vous pour un meilleur suivi.", "You are not logged in. Your order will be placed in Anonymous mode on WhatsApp. Log in for better tracking.")}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={checkoutWhatsApp}
                    className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-3 px-4 rounded-xl font-bold text-sm tracking-wide shadow-md transition flex items-center justify-center space-x-2 glow-green"
                  >
                    <span>{t("Valider & Payer via Whatsapp", "Validate & Pay via WhatsApp")}</span>
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.456h.008c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </button>
                  <p className="text-[10px] text-gray-400 text-center uppercase tracking-wider font-semibold">
                    {t("Expédition sécurisée par les transporteurs Mashamba", "Secure shipping by Mashamba carriers")}
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
