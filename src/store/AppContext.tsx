import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Product, Order, Notification, AdminPermissions, AccountType, WholesalerType, WholesalerProfile } from '../types';
import { getStoredData, writeStoredData, initializeSaaSData } from '../mock-data/generator';

interface CartItem {
  product: Product;
  quantity: number;
}

interface ToastMessage {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

interface AppContextType {
  currentUser: User | null;
  users: User[];
  wholesalers: WholesalerProfile[];
  products: Product[];
  orders: Order[];
  notifications: Notification[];
  permissions: AdminPermissions;
  cart: CartItem[];
  route: string;
  selectedCategory: string | null;
  searchQuery: string;
  toasts: ToastMessage[];
  isAuthModalOpen: boolean;
  authTab: 'login' | 'register';
  activeDashboardTab: string;
  language: 'fr' | 'en';
  setLanguage: (lang: 'fr' | 'en') => void;
  t: (fr: string, en: string) => string;
  
  // Navigation & UI
  setRoute: (route: string) => void;
  setSelectedCategory: (cat: string | null) => void;
  setSearchQuery: (query: string) => void;
  showToast: (msg: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  openAuthModal: (tab?: 'login' | 'register') => void;
  closeAuthModal: () => void;
  setActiveDashboardTab: (tab: string) => void;

  // Authentication
  login: (email: string, password?: string, targetRole?: AccountType) => boolean;
  registerUser: (userData: { name: string; email: string; phone: string; password?: string; accountType: AccountType; vendorType?: string; companyName?: string }) => void;
  logout: () => void;
  
  // Cart operations
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  checkoutWhatsApp: () => void;

  // Product CRUD
  addProduct: (productData: Omit<Product, 'id' | 'vendorId' | 'vendorName' | 'status' | 'salesCount'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  approveProduct: (productId: string) => void;
  rejectProduct: (productId: string) => void;

  // User Control
  toggleUserStatus: (userId: string) => void;
  deleteUser: (userId: string) => void;
  updatePermissions: (perms: AdminPermissions) => void;

  // State actions
  addSimulatedNotification: (title: string, msg: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
  drawTombolaTicket: (userName: string) => { won: boolean; reward?: string; error?: string };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // Initialize mock data in storage on mount
  useEffect(() => {
    initializeSaaSData();
  }, []);

  const [users, setUsers] = useState<User[]>(() => getStoredData<User[]>('mashamba_users', []));
  const [wholesalers, setWholesalers] = useState<WholesalerProfile[]>(() => getStoredData<WholesalerProfile[]>('mashamba_wholesalers', []));
  const [products, setProducts] = useState<Product[]>(() => getStoredData<Product[]>('mashamba_products', []));
  const [orders, setOrders] = useState<Order[]>(() => getStoredData<Order[]>('mashamba_orders', []));
  const [notifications, setNotifications] = useState<Notification[]>(() => getStoredData<Notification[]>('mashamba_notifications', []));
  const [permissions, setPermissions] = useState<AdminPermissions>(() => getStoredData<AdminPermissions>('mashamba_permissions', {
    manageUsers: true,
    manageProducts: true,
    manageOrders: true,
    manageReports: true,
    managePayments: true,
    manageVendors: true
  }));

  // Session user storage
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const raw = sessionStorage.getItem('mashamba_current_user');
    if (raw) return JSON.parse(raw) as User;
    // Default logged out, but let users see prefilled inputs
    return null;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const raw = localStorage.getItem('mashamba_cart');
    return raw ? JSON.parse(raw) : [];
  });

  const [route, setRouteState] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [activeDashboardTab, setActiveDashboardTab] = useState('overview');
  
  const [language, setLanguageState] = useState<'fr' | 'en'>(() => {
    return (localStorage.getItem('mashamba_language') as 'fr' | 'en') || 'fr';
  });

  const setLanguage = (lang: 'fr' | 'en') => {
    setLanguageState(lang);
    localStorage.setItem('mashamba_language', lang);
  };

  const t = (fr: string, en: string) => {
    return language === 'en' ? en : fr;
  };

  // Sync to database triggers
  useEffect(() => {
    writeStoredData('mashamba_users', users);
  }, [users]);
  useEffect(() => {
    writeStoredData('mashamba_wholesalers', wholesalers);
  }, [wholesalers]);
  useEffect(() => {
    writeStoredData('mashamba_products', products);
  }, [products]);
  useEffect(() => {
    writeStoredData('mashamba_orders', orders);
  }, [orders]);
  useEffect(() => {
    writeStoredData('mashamba_notifications', notifications);
  }, [notifications]);
  useEffect(() => {
    writeStoredData('mashamba_permissions', permissions);
  }, [permissions]);
  useEffect(() => {
    localStorage.setItem('mashamba_cart', JSON.stringify(cart));
  }, [cart]);

  // Handle route change
  const setRoute = (newRoute: string) => {
    setRouteState(newRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toast utilities
  const showToast = (message: string, type: 'info' | 'success' | 'warning' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(4);
    setToasts(prev => [...prev, { id, message, type }]);
    
    // Auto erase toast
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const openAuthModal = (tab: 'login' | 'register' = 'login') => {
    setAuthTab(tab);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  // Authentication Mock
  const login = (email: string, password?: string, targetRole?: AccountType): boolean => {
    const emailLower = email.toLowerCase().trim();
    
    // Match by email and targetRole if specified
    let user = users.find(u => 
      u.email.toLowerCase().trim() === emailLower && 
      (!targetRole || u.accountType === targetRole)
    );

    // Fallback if targetRole is not found or not matched
    if (!user) {
      user = users.find(u => u.email.toLowerCase().trim() === emailLower);
    }

    if (!user) {
      showToast("Adresse email introuvable. Veuillez vous inscrire ou utiliser le compte d'essai.", "error");
      return false;
    }
    
    if (user.status === 'suspended') {
      showToast("Désolé, votre compte est suspendu par un administrateur.", "error");
      return false;
    }

    // Exclusively restrict Admin and Superadmin logins to abrahamlumbuku@gmial.com and solodivinda
    if (user.accountType === 'admin' || user.accountType === 'superadmin') {
      if (emailLower !== 'abrahamlumbuku@gmial.com' || password !== 'solodivinda') {
        showToast("Accès refusé. Seuls les identifiants administrateurs principaux de Mashamba sont autorisés.", "error");
        return false;
      }
    }

    // Password validation: if the user has a registered password, we must check it.
    if (user.password && user.password !== password) {
      showToast("Mot de passe incorrect.", "error");
      return false;
    }

    setCurrentUser(user);
    sessionStorage.setItem('mashamba_current_user', JSON.stringify(user));
    setIsAuthModalOpen(false);
    showToast(`Bienvenue de retour, ${user.name} ! En tant que ${user.accountType.toUpperCase()}`, 'success');
    
    // Redirect to dashboard or appropriate layout
    setRoute('dashboard');
    setActiveDashboardTab('overview');
    return true;
  };

  const registerUser = (userData: { 
    name: string; 
    email: string; 
    phone: string; 
    password?: string;
    accountType: AccountType; 
    vendorType?: string; 
    companyName?: string 
  }) => {
    const emailLower = userData.email.toLowerCase().trim();

    // Prevent random users from registering as admin or superadmin
    if (userData.accountType === 'admin' || userData.accountType === 'superadmin') {
      if (emailLower !== 'abrahamlumbuku@gmial.com' || userData.password !== 'solodivinda') {
        showToast("Seul l'administrateur système principal de Mashamba peut s'enregistrer avec ces droits.", "error");
        return;
      }
    }

    const exists = users.some(u => u.email.toLowerCase() === emailLower);
    if (exists) {
      showToast("Un compte possède déjà cette adresse email.", "error");
      return;
    }

    const newUser: User = {
      id: `user-sim-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      password: userData.password,
      accountType: userData.accountType,
      status: 'active',
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80`
    };

    setUsers(prev => [newUser, ...prev]);

    if (userData.accountType === 'vendor' && userData.companyName) {
      const vProfile: WholesalerProfile = {
        userId: newUser.id,
        companyName: userData.companyName,
        type: (userData.vendorType || 'produits agricoles') as WholesalerType,
        revenue: 0,
        rating: 5.0
      };
      setWholesalers(prev => [vProfile, ...prev]);
    }

    setCurrentUser(newUser);
    sessionStorage.setItem('mashamba_current_user', JSON.stringify(newUser));
    setIsAuthModalOpen(false);
    showToast(`Votre compte ${newUser.accountType} a été créé et activé !`, 'success');
    setRoute('dashboard');
    setActiveDashboardTab('overview');
  };

  const logout = () => {
    setCurrentUser(null);
    sessionStorage.removeItem('mashamba_current_user');
    showToast("Vous avez été déconnecté.", "info");
    setRoute('home');
  };

  // Cart operations
  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        showToast(`Quantité mise à jour pour ${product.name}`, 'success');
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      showToast(`${product.name} ajouté au panier`, 'success');
      return [...prev, { product, quantity }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
    showToast("Produit retiré du panier", "info");
  };

  const clearCart = () => {
    setCart([]);
  };

  // Simulated WhatsApp checkout redirect with real items
  const checkoutWhatsApp = () => {
    if (cart.length === 0) {
      showToast("Votre panier est vide", "error");
      return;
    }

    const orderId = `order-100${orders.length + 1}`;
    const itemsText = cart.map(item => 
      `- *${item.product.name}* (x${item.quantity}) : ${item.product.price} USD/u`
    ).join('%0A');

    const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0).toFixed(2);
    
    // Format full messages for African agro-buyers WhatsApp Integration
    const message = `*CHAKULA SAFI MASHAMBA - COMMANDE ${orderId}*%0A%0A` +
      `Bonjour, je souhaite valider la commande de gros suivante :%0A%0A` +
      `${itemsText}%0A%0A` +
      `*Total général :* *${total} USD*%0A` +
      `*Client :* ${currentUser?.name || 'Acheteur Anonyme'}%0A` +
      `*Téléphone :* ${currentUser?.phone || 'Non renseigné'}%0A%0A` +
      `Merci d'initier la facturation et les consignes de transport.`;

    // Save of the simulated order locally
    if (currentUser) {
      // Group items per vendor inside the system (simulate multi-orders if multiple vendors)
      const testVendorId = cart[0].product.vendorId;
      const testVendorName = cart[0].product.vendorName;

      const newOrder: Order = {
        id: orderId,
        userId: currentUser.id,
        userName: currentUser.name,
        vendorId: testVendorId,
        vendorName: testVendorName,
        items: cart.map(i => ({
          productId: i.product.id,
          name: i.product.name,
          price: i.product.price,
          quantity: i.quantity
        })),
        totalAmount: Number(total),
        status: 'En cours',
        createdAt: new Date().toISOString()
      };

      setOrders(prev => [newOrder, ...prev]);

      // Add a live seller notification
      addSimulatedNotification(
        'Nouvelle commande de gros',
        `Le client ${currentUser.name} a commandé d'une valeur totale de ${total} USD.`,
        'success'
      );
    }

    clearCart();
    showToast("Commande enregistrée ! Redirection vers la passerelle de paiement WhatsApp...", "success");

    // Open WhatsApp in new tab as per system instructions
    const whatsappUrl = `https://wa.me/243831700110?text=${message}`;
    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noreferrer');
    }, 1500);
  };

  // Product CRUD
  const addProduct = (pData: Omit<Product, 'id' | 'vendorId' | 'vendorName' | 'status' | 'salesCount'>) => {
    if (!currentUser || currentUser.accountType !== 'vendor') {
      showToast("Seuls les grossistes approuvés peuvent ajouter des produits.", "error");
      return;
    }

    const company = wholesalers.find(w => w.userId === currentUser.id)?.companyName || currentUser.name;

    const newProduct: Product = {
      ...pData,
      id: `product-sim-${Date.now()}`,
      vendorId: currentUser.id,
      vendorName: company,
      status: 'pending', // Pending admin approval on Mashamba B2B
      salesCount: 0
    };

    setProducts(prev => [newProduct, ...prev]);
    showToast("Produit créé ! En attente d'approbation par les administrateurs Mashamba.", "success");
    
    addSimulatedNotification(
      'Nouveau produit à valider',
      `Le grossiste ${company} a téléversé le produit ${newProduct.name}.`,
      'info'
    );
  };

  const updateProduct = (updated: Product) => {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
    showToast("Les informations du produit ont été mises à jour.", "success");
  };

  const deleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    showToast("Le produit a été définitivement supprimé de la base.", "warning");
  };

  const approveProduct = (productId: string) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, status: 'approved' } : p));
    showToast("Le produit agroalimentaire a été validé et est en vitrine.", "success");
  };

  const rejectProduct = (productId: string) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, status: 'rejected' } : p));
    showToast("Le produit a été rejeté par la modération.", "warning");
  };

  // User Control
  const toggleUserStatus = (userId: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const nextStatus = u.status === 'active' ? 'suspended' : 'active';
        showToast(`Statut de ${u.name} mis à jour : ${nextStatus.toUpperCase()}`, 'info');
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  const deleteUser = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    showToast("Compte utilisateur supprimé des bases Mashamba.", "error");
  };

  const updatePermissions = (perms: AdminPermissions) => {
    setPermissions(perms);
    showToast("Autorisations d'administration sauvegardées et appliquées.", "success");
  };

  // Core notification insertion
  const addSimulatedNotification = (title: string, message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    const newNotif: Notification = {
      id: `notification-${Date.now()}`,
      title,
      message,
      type,
      createdAt: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Spin the Tombola Flash wheel
  const drawTombolaTicket = (userName: string): { won: boolean; reward?: string; error?: string } => {
    const ticketCost = 5;
    
    // Simple chance logic
    const rates = [
      { name: 'Bon d\'achat de 50$ (Gros)', type: 'voucher', chance: 0.05 },
      { name: 'Livraison gratuite sur votre bœuf d\'Ituri', type: 'free', chance: 0.15 },
      { name: 'Réduction de 25% sur la volaille', type: 'discount', chance: 0.25 },
      { name: 'Un carton de Capitaine frais offert', type: 'free', chance: 0.08 },
      { name: 'Bon de réduction de 10$', type: 'voucher', chance: 0.22 }
    ];

    const rolled = Math.random();
    let index = -1;
    let accum = 0;

    for (let i = 0; i < rates.length; i++) {
      accum += rates[i].chance;
      if (rolled <= accum) {
        index = i;
        break;
      }
    }

    if (index !== -1) {
      const reward = rates[index].name;

      // Register the draw in live orders or logs as simulated reward
      addSimulatedNotification(
        'Gagnant de la Tombola !',
        `${userName} a remporté : ${reward}! Félicitations.`,
        'success'
      );

      return { won: true, reward };
    }

    return { won: false };
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      users,
      wholesalers,
      products,
      orders,
      notifications,
      permissions,
      cart,
      route,
      selectedCategory,
      searchQuery,
      toasts,
      isAuthModalOpen,
      authTab,
      activeDashboardTab,
      language,
      setLanguage,
      t,
      
      setRoute,
      setSelectedCategory,
      setSearchQuery,
      showToast,
      removeToast,
      openAuthModal,
      closeAuthModal,
      setActiveDashboardTab,

      login,
      registerUser,
      logout,
      
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      checkoutWhatsApp,

      addProduct,
      updateProduct,
      deleteProduct,
      approveProduct,
      rejectProduct,

      toggleUserStatus,
      deleteUser,
      updatePermissions,

      addSimulatedNotification,
      drawTombolaTicket
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
