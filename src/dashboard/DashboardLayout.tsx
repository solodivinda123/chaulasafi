import React, { useState, useMemo } from 'react';
import { useApp } from '../store/AppContext';
import { Product, Order, User, WholesalerProfile, AdminPermissions, WholesalerType } from '../types';
import { 
  BarChart3, Users, ClipboardList, Package, DollarSign, Power, 
  Settings, Key, Plus, Trash2, Check, X, ShieldAlert, Edit3, 
  Heart, Bell, UserCheck, TrendingUp, AlertCircle, ShoppingBag, Download, ArrowUp, Calendar, Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function DashboardLayout() {
  const {
    currentUser,
    users,
    wholesalers,
    products,
    orders,
    notifications,
    permissions,
    setRoute,
    logout,
    showToast,
    addProduct,
    updateProduct,
    deleteProduct,
    approveProduct,
    rejectProduct,
    toggleUserStatus,
    deleteUser,
    updatePermissions
  } = useApp();

  const [activeTab, setActiveTab] = useState<string>('overview');

  // Interactive states for product creation/editing
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [pName, setPName] = useState('');
  const [pPrice, setPPrice] = useState('');
  const [pCategory, setPCategory] = useState('Bœuf');
  const [pDescription, setPDescription] = useState('');
  const [pStock, setPStock] = useState('100');

  // Profile editing details
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '');
  const [editEmail, setEditEmail] = useState(currentUser?.email || '');

  // Safety return if logged out
  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto text-center py-20 space-y-6">
        <div className="bg-amber-50 p-4 rounded-full max-w-max mx-auto text-amber-500 border border-amber-200">
          <ShieldAlert className="w-12 h-12" />
        </div>
        <h3 className="text-xl font-bold text-m-dark">Accès Restreint</h3>
        <p className="text-sm text-gray-500">
          Veuillez vous authentifier sur la plateforme pour concevoir et inspecter vos commandes ou votre commerce.
        </p>
        <button
          onClick={() => setRoute('home')}
          className="bg-m-green text-white py-3 px-6 rounded-xl font-bold text-xs"
        >
          Retourner à l'accueil
        </button>
      </div>
    );
  }

  // --- 1. CLIENT DASHBOARD MODULE ---
  const ClientDashboard = () => {
    // Math statistics
    const clientOrders = useMemo(() => orders.filter(o => o.userId === currentUser.id), [orders]);
    const expenses = useMemo(() => clientOrders.reduce((acc, o) => acc + o.totalAmount, 0), [clientOrders]);
    const favoriteCategories = useMemo(() => {
      if (clientOrders.length === 0) return 'Aucune';
      return 'Bœuf & Poisson';
    }, [clientOrders]);

    const handleProfileSave = (e: React.FormEvent) => {
      e.preventDefault();
      showToast("Fiche profil mise à jour (simulation démo réussie) !", "success");
    };

    return (
      <div className="space-y-8 animate-fade-in">
        {/* Core Quick Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-4">
            <div className="p-3 bg-m-green/10 rounded-xl text-m-green">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">Mes réservations de gros</p>
              <h4 className="text-2xl font-black text-m-dark-green leading-tight">{clientOrders.length} commandes</h4>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-4">
            <div className="p-3 bg-m-gold/15 rounded-xl text-m-gold">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">Dépenses Facturées</p>
              <h4 className="text-2xl font-black text-m-dark-green leading-tight">{expenses.toFixed(0)} USD</h4>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-4">
            <div className="p-3 bg-red-50 rounded-xl text-red-500">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">Secteur Préféré</p>
              <h4 className="text-2xl font-black text-m-dark-green leading-tight">{favoriteCategories}</h4>
            </div>
          </div>
        </div>

        {/* Dynamic Nav Tabs */}
        <div className="flex border-b border-gray-200">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 text-xs font-bold uppercase border-b-2 transition ${activeTab === 'overview' ? 'border-m-green text-m-dark-green' : 'border-transparent text-gray-400'}`}
          >
            Historique des commandes
          </button>
          <button 
            onClick={() => setActiveTab('profile')}
            className={`py-3 px-4 text-xs font-bold uppercase border-b-2 transition ${activeTab === 'profile' ? 'border-m-green text-m-dark-green' : 'border-transparent text-gray-400'}`}
          >
            Editer mon Profil
          </button>
        </div>

        {activeTab === 'overview' ? (
          /* Command tables */
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-sm text-m-dark-green uppercase">Mes Commandes Récentes</h3>
              <span className="text-xs text-gray-400 font-bold">Total: {clientOrders.length} enregistrements</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-m-dark uppercase text-[10px] tracking-wider font-bold">
                    <th className="p-4">CODE COMMANDE</th>
                    <th className="p-4">MERCHANT WHOLSALER</th>
                    <th className="p-4">VIVRES ACHETÉS</th>
                    <th className="p-4 text-right">MONTANT FACTURÉ</th>
                    <th className="p-4 text-center">STATUT DE TRAITEMENT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs">
                  {clientOrders.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-gray-400 font-medium">
                        Vous n'avez pas encore passé de commande. Explorez notre vitrine de gros !
                      </td>
                    </tr>
                  ) : (
                    clientOrders.map(o => (
                      <tr key={o.id} className="hover:bg-gray-50/50">
                        <td className="p-4 font-black text-m-dark-green font-mono">{o.id}</td>
                        <td className="p-4 font-semibold text-gray-500">{o.vendorName}</td>
                        <td className="p-4 font-bold text-m-dark max-w-[200px] truncate">
                          {o.items.map(i => `${i.name} (x${i.quantity})`).join(', ')}
                        </td>
                        <td className="p-4 text-right font-extrabold text-m-dark-green">{o.totalAmount} USD</td>
                        <td className="p-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                            o.status === 'Livré' ? 'bg-emerald-100 text-emerald-800' :
                            o.status === 'Annulé' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {o.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Profile updating forms */
          <form onSubmit={handleProfileSave} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm max-w-xl space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Nom Complet</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full border border-gray-200 p-2.5 rounded-lg text-xs font-semibold focus:outline-none focus:border-m-green"
                />
              </div>
              
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Téléphone de livraison</label>
                <input
                  type="tel"
                  required
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full border border-gray-200 p-2.5 rounded-lg text-xs font-semibold focus:outline-none focus:border-m-green"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase">Adresse Électronique</label>
              <input
                type="email"
                required
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                className="w-full border border-gray-200 p-2.5 rounded-lg text-xs font-semibold focus:outline-none focus:border-m-green"
              />
            </div>

            <button
              type="submit"
              className="bg-m-green hover:bg-m-dark-green text-white py-3.5 px-6 rounded-xl text-xs font-bold font-display"
            >
              Enregistrer les changements
            </button>
          </form>
        )}
      </div>
    );
  };

  // --- 2. VENDOR/GROSSISTE DASHBOARD MODULE ---
  const VendorDashboard = () => {
    // Filter wholesaler fields and products rattachées
    const myProfile = useMemo(() => wholesalers.find(w => w.userId === currentUser.id), [wholesalers]);
    const myProducts = useMemo(() => products.filter(p => p.vendorId === currentUser.id), [products]);
    const incomingOrders = useMemo(() => orders.filter(o => o.vendorId === currentUser.id), [orders]);

    const handleAddProductSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!pName || !pPrice) {
        showToast("Veuillez renseigner le nom et le prix de gros.", "warning");
        return;
      }
      
      addProduct({
        name: pName,
        price: Number(pPrice),
        category: pCategory,
        // Default category images support
        image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=400&q=80',
        description: pDescription || `${pName} de qualité supérieure.`
      });

      // Clear forms
      setPName('');
      setPPrice('');
      setPDescription('');
      setIsAddProductOpen(false);
    };

    return (
      <div className="space-y-8 animate-fade-in">
        {/* Core dynamic statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-4">
            <div className="p-3 bg-emerald-100 rounded-xl text-emerald-700">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">Revenus de Gros</p>
              <h4 className="text-xl font-black text-m-dark-green leading-none">
                {myProfile ? myProfile.revenue.toLocaleString() : '0'} USD
              </h4>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-4">
            <div className="p-3 bg-m-green/10 rounded-xl text-m-green">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">Produits en Vitrine</p>
              <h4 className="text-xl font-black text-m-dark-green leading-none">{myProducts.length} articles</h4>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-4">
            <div className="p-3 bg-purple-100 rounded-xl text-purple-700">
              <ClipboardList className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">Commandes Reçues</p>
              <h4 className="text-xl font-black text-m-dark-green leading-none">{incomingOrders.length} fiches</h4>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-4">
            <div className="p-3 bg-amber-100 rounded-xl text-amber-700">
              <Star className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">Note de fiabilité</p>
              <h4 className="text-xl font-black text-m-dark-green leading-none">
                {myProfile ? myProfile.rating : '5.0'} / 5
              </h4>
            </div>
          </div>
        </div>

        {/* Header toolbar */}
        <div className="flex border-b border-gray-200">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 text-xs font-bold uppercase border-b-2 transition ${activeTab === 'overview' ? 'border-m-green text-m-dark-green' : 'border-transparent text-gray-400'}`}
          >
            Gestion des produits ({myProducts.length})
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`py-3 px-4 text-xs font-bold uppercase border-b-2 transition ${activeTab === 'orders' ? 'border-m-green text-m-dark-green' : 'border-transparent text-gray-400'}`}
          >
            Suivi des commandes ({incomingOrders.length})
          </button>
        </div>

        {activeTab === 'overview' ? (
          /* Products manager CRUD table specs */
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-gray-50 p-4 border border-gray-100 rounded-2xl">
              <div>
                <h4 className="font-bold text-xs text-m-dark uppercase tracking-wide">Vitrine B2B de : {myProfile?.companyName || currentUser.name}</h4>
                <p className="text-[10px] text-gray-400 mt-1">Ajoutez, modifiez ou supprimez vos propositions de gros.</p>
              </div>
              <button
                onClick={() => setIsAddProductOpen(!isAddProductOpen)}
                className="bg-m-green hover:bg-m-dark-green text-white py-2 px-4 rounded-xl text-xs font-bold font-display flex items-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter un produit</span>
              </button>
            </div>

            {/* Add product toggle form panel */}
            <AnimatePresence>
              {isAddProductOpen && (
                <motion.form
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  onSubmit={handleAddProductSubmit}
                  className="bg-white border border-gray-200 p-6 rounded-2xl space-y-4 shadow-inner overflow-hidden"
                >
                  <h4 className="text-xs font-black text-m-dark-green uppercase border-b border-gray-100 pb-2">Formulaire d'enregistrement d'article frais</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Nom du Produit (Gros)</label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Cuisses de Poulet de Ponte (Carton 15kg)..."
                        value={pName}
                        onChange={(e) => setPName(e.target.value)}
                        className="w-full border border-gray-200 p-2.5 rounded-lg text-xs font-semibold focus:outline-none focus:border-m-green"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Prix unitaire de gros (USD)</label>
                      <input
                        type="number"
                        required
                        placeholder="Ex: 24.50"
                        value={pPrice}
                        onChange={(e) => setPPrice(e.target.value)}
                        className="w-full border border-gray-200 p-2.5 rounded-lg text-xs font-semibold focus:outline-none focus:border-m-green"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Catégorie</label>
                      <select
                        value={pCategory}
                        onChange={(e) => setPCategory(e.target.value)}
                        className="w-full border border-gray-200 p-2.5 rounded-lg text-xs font-semibold focus:outline-none focus:border-m-green cursor-pointer"
                      >
                        <option value="Poisson">Poisson & Marée</option>
                        <option value="Bœuf">Boucherie Bœuf</option>
                        <option value="Poulet">Volaille Poulet</option>
                        <option value="Produits à base de maïs">Maïs, Semoule & Céréales</option>
                        <option value="Poisson séché">Poisson Séché</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Description logistique & Provenance</label>
                    <textarea
                      placeholder="Indiquez le conditionnement de gros, la région de provenance et la date limite de conservation..."
                      value={pDescription}
                      onChange={(e) => setPDescription(e.target.value)}
                      className="w-full border border-gray-200 p-2.5 rounded-lg text-xs font-semibold focus:outline-none focus:border-m-green h-20"
                    />
                  </div>

                  <div className="flex justify-end space-x-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsAddProductOpen(false)}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-500 rounded-lg transition"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-m-green hover:bg-m-dark-green text-white text-xs font-bold rounded-lg transition"
                    >
                      Soumettre à validation admin
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* List Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-m-dark uppercase text-[10px] tracking-wider font-bold">
                    <th className="p-4">PHOTO</th>
                    <th className="p-4">NOM DE L'ARTICLE DE GROS</th>
                    <th className="p-4">CATÉGORIE</th>
                    <th className="p-4">PRIX DE GROS</th>
                    <th className="p-4">VALIDATION STATUS</th>
                    <th className="p-4 text-center">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs">
                  {myProducts.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-gray-400">
                        Aucun produit enregistré. Utilisez le bouton "Ajouter un produit" ci-dessus pour simuler un apport.
                      </td>
                    </tr>
                  ) : (
                    myProducts.map(p => (
                      <tr key={p.id}>
                        <td className="p-4">
                          <img src={p.image} className="w-10 h-10 object-cover rounded-lg border border-gray-100" referrerPolicy="no-referrer" />
                        </td>
                        <td className="p-4 font-bold text-m-dark">{p.name}</td>
                        <td className="p-4 text-gray-500">{p.category}</td>
                        <td className="p-4 font-extrabold text-m-dark-green">{p.price} USD</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wide ${
                            p.status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                            p.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {p.status === 'approved' ? 'Visibilité active' : p.status === 'rejected' ? 'Refusé' : 'Vérification'}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => deleteProduct(p.id)}
                            className="p-1.5 bg-red-50 text-red-500 hover:bg-red-100 rounded-lg transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Incoming Wholesale Orders */
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden text-xs">
            <div className="p-5 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h4 className="font-bold uppercase text-m-dark-green h-5">Arrivée des livraisons de gros</h4>
              <span className="text-[10px] bg-m-gold/20 text-m-dark px-2 py-0.5 rounded-full font-bold uppercase">Simulation active</span>
            </div>
            
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 text-m-dark uppercase text-[10px] tracking-wider font-bold">
                  <th className="p-4">CODE FICHE</th>
                  <th className="p-4">CLIENT</th>
                  <th className="p-4">VIVRES DEMANDÉS (GROS)</th>
                  <th className="p-4 text-right">TOTAL COMPTABILISE</th>
                  <th className="p-4 text-center">EXÉCUTION LOGISTIQUE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {incomingOrders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-400">Aucune commande n'a encore été passée pour votre stock.</td>
                  </tr>
                ) : (
                  incomingOrders.map(o => (
                    <tr key={o.id}>
                      <td className="p-4 font-black text-gray-800 font-mono">{o.id}</td>
                      <td className="p-4 font-semibold text-gray-600">{o.userName}</td>
                      <td className="p-4 font-bold text-m-dark">
                        {o.items.map(i => `${i.name} (x${i.quantity})`).join(', ')}
                      </td>
                      <td className="p-4 text-right font-extrabold text-m-dark-green">{o.totalAmount} USD</td>
                      <td className="p-4 text-center">
                        <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold ${
                          o.status === 'Livré' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };

  // --- 3. MODÈRATEUR/ADMIN DASHBOARD MODULE ---
  const AdminDashboard = () => {
    const clientsCount = users.filter(u => u.accountType === 'client').length;
    const vendorCount = users.filter(u => u.accountType === 'vendor').length;
    const pendingProducts = useMemo(() => products.filter(p => p.status === 'pending'), [products]);

    return (
      <div className="space-y-8 animate-fade-in text-xs">
        {/* Statistics headers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-4">
            <div className="p-3 bg-purple-100 rounded-xl text-purple-700">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">Clients à Gérer</p>
              <h4 className="text-xl font-black text-m-dark-green leading-none">{clientsCount} clients</h4>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-4">
            <div className="p-3 bg-amber-100 rounded-xl text-amber-700">
              <Plus className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">Validation encours</p>
              <span className="text-xl font-black text-m-dark-green leading-none bg-amber-100 px-2 py-0.5 rounded-lg animate-pulse">{pendingProducts.length} produits</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-4">
            <div className="p-3 bg-blue-100 rounded-xl text-blue-700">
              <ClipboardList className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">Total Grossistes</p>
              <h4 className="text-xl font-black text-m-dark-green leading-none">{vendorCount} coopératives</h4>
            </div>
          </div>
        </div>

        {/* Action switch panels */}
        <div className="flex border-b border-gray-200">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 text-xs font-bold uppercase border-b-2 transition ${activeTab === 'overview' ? 'border-m-green text-m-dark-green' : 'border-transparent text-gray-400'}`}
          >
            Modération des Vivres ({pendingProducts.length})
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`py-3 px-4 text-xs font-bold uppercase border-b-2 transition ${activeTab === 'users' ? 'border-m-green text-m-dark-green' : 'border-transparent text-gray-400'}`}
          >
            Fichier Utilisateurs ({users.length})
          </button>
          <button 
            onClick={() => setActiveTab('reports')}
            className={`py-3 px-4 text-xs font-bold uppercase border-b-2 transition ${activeTab === 'reports' ? 'border-m-green text-m-dark-green' : 'border-transparent text-gray-400'}`}
          >
            Rapports de Marché
          </button>
        </div>

        {activeTab === 'overview' ? (
          /* Products Validation screen */
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h4 className="font-extrabold uppercase text-m-dark-green">Vivres en attente d'évaluation de fraîcherie</h4>
              <span className="text-[10px] text-m-gray font-bold">Sécurité d'alimentation Mashamba RDC</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-m-dark uppercase text-[10px] tracking-wider font-bold">
                    <th className="p-4">PRODUIT</th>
                    <th className="p-4">GROSSISTE</th>
                    <th className="p-4">CATÉGORIE</th>
                    <th className="p-4">PRIX GROS UNITE</th>
                    <th className="p-4 text-center">ÉVALUATION SANITAIRE / ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {pendingProducts.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-gray-400 font-semibold text-xs">
                        ✓ Aucun produit agroalimentaire en attente de vérification ! Votre vitrine est à jour.
                      </td>
                    </tr>
                  ) : (
                    pendingProducts.map(p => (
                      <tr key={p.id}>
                        <td className="p-4">
                          <div className="flex items-center space-x-3">
                            <img src={p.image} className="w-10 h-10 object-cover rounded-lg" referrerPolicy="no-referrer" />
                            <div>
                              <p className="font-black text-m-dark">{p.name}</p>
                              <p className="text-[10px] text-gray-400 line-clamp-1 max-w-sm">{p.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-semibold text-gray-500">{p.vendorName}</td>
                        <td className="p-4 font-bold text-m-green">{p.category}</td>
                        <td className="p-4 font-extrabold text-m-dark-green">{p.price} USD</td>
                        <td className="p-4 text-center">
                          <div className="flex items-center justify-center space-x-1">
                            <button
                              onClick={() => approveProduct(p.id)}
                              className="px-3 py-1 bg-emerald-500 text-white rounded-lg text-[10px] font-bold hover:bg-emerald-600 transition"
                            >
                              Approuver
                            </button>
                            <button
                              onClick={() => rejectProduct(p.id)}
                              className="px-3 py-1 bg-red-500 text-white rounded-lg text-[10px] font-bold hover:bg-red-600 transition"
                            >
                              Rejeter
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : activeTab === 'users' ? (
          /* Users lists and status lock control */
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
              <h4 className="font-extrabold text-m-dark-green uppercase">Gestion des Utilisateurs</h4>
              <span className="text-[10px] text-gray-400 font-semibold">Gérer {users.length} comptes</span>
            </div>

            <div className="overflow-x-auto max-h-[400px]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-m-dark uppercase text-[10px] tracking-wider font-bold">
                    <th className="p-4">ID</th>
                    <th className="p-4">UTILISATEUR</th>
                    <th className="p-4">CONTACTS</th>
                    <th className="p-4">RÔLE</th>
                    <th className="p-4 text-center">ÉTAT COMPTE / ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {users.slice(0, 50).map(u => {
                    const isSelf = u.id === currentUser.id;
                    return (
                      <tr key={u.id} className="hover:bg-gray-50/50">
                        <td className="p-4 font-mono font-black text-gray-400 text-[10px]">{u.id}</td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            <img src={u.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"} className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
                            <div>
                              <p className="font-bold text-m-dark">{u.name}</p>
                              <span className="text-[9px] text-gray-400">{u.email}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-semibold text-gray-500 font-mono">{u.phone}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                            u.accountType === 'superadmin' ? 'bg-amber-100 text-amber-800' :
                            u.accountType === 'admin' ? 'bg-purple-100 text-purple-800' :
                            u.accountType === 'vendor' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {u.accountType}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          {!isSelf && (
                            <button
                              onClick={() => toggleUserStatus(u.id)}
                              className={`px-3 py-1 rounded-lg text-[10px] font-bold transition ${
                                u.status === 'active' 
                                  ? 'bg-red-50 text-red-500 hover:bg-red-100' 
                                  : 'bg-emerald-50 text-emerald-500 hover:bg-emerald-100'
                              }`}
                            >
                              {u.status === 'active' ? 'Suspendre' : 'Activer'}
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Simulated Reports */
          <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm space-y-6">
            <h4 className="font-bold text-m-dark-green uppercase">Rapports Financiers & Performances de gros</h4>
            <p className="text-xs text-gray-500">Générez et téléchargez le rapport global des transactions agro-marchés simulées du jour.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 border border-m-green/20 rounded-xl space-y-2 bg-m-green/5">
                <ClipboardList className="w-6 h-6 text-m-dark-green" />
                <h5 className="font-bold">Analyse de Pêche de Gros</h5>
                <p className="text-[10px] text-gray-500">Rapport sur l'importation de Tilapias, Mikeke & poisson séché au port fluvial de Kinshasa.</p>
                <button onClick={() => showToast("Téléchargement du rapport Poisson initié", "success")} className="text-xs text-m-dark-green font-bold flex items-center space-x-1 pt-1">
                  <Download className="w-3.5 h-3.5" /> <span>Télécharger (PDF)</span>
                </button>
              </div>

              <div className="p-4 border border-amber-200 rounded-xl space-y-2 bg-amber-500/5">
                <TrendingUp className="w-6 h-6 text-m-gold" />
                <h5 className="font-bold">Vivres de Boucherie RDC</h5>
                <p className="text-[10px] text-gray-500">Marge et distribution des carcasses de bœuf d'Ituri vers les complexes industriels d'extraction.</p>
                <button onClick={() => showToast("Téléchargement du rapport d'Ituri boucherie initié", "success")} className="text-xs text-m-dark-green font-bold flex items-center space-x-1 pt-1">
                  <Download className="w-3.5 h-3.5" /> <span>Télécharger (PDF)</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // --- 4. SUPER-ADMIN FUUTRISTIC PREMIUM DASHBOARD ---
  const SuperAdminDashboard = () => {
    // Large totals calculations
    const totalRevenue = useMemo(() => orders.filter(o => o.status === 'Livré').reduce((acc, o) => acc + o.totalAmount, 0), [orders]);
    const totalVendors = useMemo(() => users.filter(u => u.accountType === 'vendor').length, [users]);
    const totalUsersCount = users.length;
    const totalPendingNotif = notifications.filter(n => !n.read).length;

    // SVG graphics logic for the futuristic premium dashboard charts
    const monthlySalesData = [
      { month: 'Jan', sales: 45000 },
      { month: 'Fév', sales: 52000 },
      { month: 'Mar', sales: 61000 },
      { month: 'Avr', sales: 55000 },
      { month: 'Mai', sales: 72000 },
      { month: 'Juin', sales: 85000 }
    ];

    const categoryDistribution = [
      { name: 'Poisson', count: 140, color: '#5DA130' },
      { name: 'Bœuf', count: 120, color: '#2E6B1B' },
      { name: 'Volaille', count: 95, color: '#8BC34A' },
      { name: 'Maïs/Soja', count: 145, color: '#D4AF37' }
    ];

    return (
      <div className="space-y-8 animate-fade-in text-xs">
        
        {/* Futurist Cards Dashboard */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          <div className="bg-m-dark text-white p-5 rounded-2xl border border-white/10 glow-green flex flex-col justify-between h-32">
            <span className="text-[9px] text-m-gold font-bold uppercase tracking-widest flex items-center justify-between">
              <span>RÉSEAU DRC</span>
              <Users className="w-4 h-4 text-m-green" />
            </span>
            <div>
              <h4 className="text-3xl font-black font-display font-mono">{totalUsersCount}</h4>
              <p className="text-[9px] text-gray-400 font-bold uppercase">Utilisateurs enregistrés</p>
            </div>
          </div>

          <div className="bg-m-dark text-white p-5 rounded-2xl border border-white/10 flex flex-col justify-between h-32">
            <span className="text-[9px] text-m-gold font-bold uppercase tracking-widest flex items-center justify-between">
              <span>GROSSISTES</span>
              <Package className="w-4 h-4 text-m-green" />
            </span>
            <div>
              <h4 className="text-3xl font-black font-display font-mono">{totalVendors}</h4>
              <p className="text-[9px] text-gray-400 font-bold uppercase">Marchands Coopératives</p>
            </div>
          </div>

          <div className="bg-m-dark text-white p-5 rounded-2xl border border-white/10 flex flex-col justify-between h-32">
            <span className="text-[9px] text-m-gold font-bold uppercase tracking-widest flex items-center justify-between">
              <span>FICHE LOGISTIQUE</span>
              <ClipboardList className="w-4 h-4 text-m-green" />
            </span>
            <div>
              <h4 className="text-3xl font-black font-display font-mono">{orders.length}</h4>
              <p className="text-[9px] text-gray-400 font-bold uppercase">Bons de Livraison</p>
            </div>
          </div>

          <div className="bg-m-dark text-white p-5 rounded-2xl border border-white/10 flex flex-col justify-between h-32">
            <span className="text-[9px] text-m-gold font-bold uppercase tracking-widest flex items-center justify-between">
              <span>VIVRES TOTAUX</span>
              <Package className="w-4 h-4 text-m-green" />
            </span>
            <div>
              <h4 className="text-3xl font-black font-mono">{products.length}</h4>
              <p className="text-[9px] text-gray-400 font-bold uppercase">Articles en vitrine</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-m-green to-m-dark-green text-white p-5 rounded-2xl shadow-lg glow-green flex flex-col justify-between h-32 sm:col-span-1">
            <span className="text-[9px] text-m-gold font-bold uppercase tracking-widest flex items-center justify-between">
              <span>CAPITAUX MASHAMBA</span>
              <DollarSign className="w-4 h-4 text-white" />
            </span>
            <div>
              <h4 className="text-2xl font-black font-mono">{totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })} $</h4>
              <p className="text-[9px] text-white/70 font-bold uppercase">Revenu global perçu</p>
            </div>
          </div>
        </div>

        {/* Dynamic charts area with custom responsive robust SVG graphics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Custom SVG Line charts representing Monthly Sales Growth */}
          <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h4 className="font-extrabold text-sm text-m-dark-green uppercase">Croissance de Volume Marchand ($)</h4>
                <p className="text-[10px] text-gray-400 mt-1">Évaluation des vivres sécurisés livrés aux complexes d'Afrique Centrale</p>
              </div>
              <div className="flex items-center space-x-1 text-xs font-bold text-m-green bg-m-green/10 px-2.5 py-1 rounded-lg">
                <ArrowUp className="w-4 h-4" />
                <span>+ 24.3% vs Mai</span>
              </div>
            </div>

            {/* Premium custom SVG charts graph canvas */}
            <div className="h-56 relative w-full pt-4">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 500 200">
                {/* Horizontal mesh guidelines */}
                <line x1="0" y1="40" x2="500" y2="40" stroke="#f1f1f1" strokeDasharray="4" />
                <line x1="0" y1="100" x2="500" y2="100" stroke="#f1f1f1" strokeDasharray="4" />
                <line x1="0" y1="160" x2="500" y2="160" stroke="#f1f1f1" strokeDasharray="4" />

                {/* Drawn curve route line paths */}
                <path
                  d="M 20 150 L 100 130 L 180 90 L 260 110 L 340 60 L 420 30"
                  fill="none"
                  stroke="var(--color-m-green)"
                  strokeWidth="45"
                  className="stroke-linecap-round"
                />

                {/* High contrast gradient area paths */}
                <path
                  d="M 20 150 L 100 130 L 180 90 L 260 110 L 340 60 L 420 30 L 420 180 L 20 180 Z"
                  fill="url(#grad-green-saas)"
                  opacity="0.12"
                />

                {/* Joint dots markers circles */}
                <circle cx="20" cy="150" r="5" fill="var(--color-m-gold)" />
                <circle cx="100" cy="130" r="5" fill="var(--color-m-gold)" />
                <circle cx="180" cy="90" r="5" fill="var(--color-m-gold)" />
                <circle cx="260" cy="110" r="5" fill="var(--color-m-gold)" />
                <circle cx="340" cy="60" r="5" fill="var(--color-m-gold)" />
                <circle cx="420" cy="30" r="5" fill="var(--color-m-gold)" />

                {/* X axis descriptions */}
                <text x="20" y="195" fill="#9ca3af" fontSize="10" textAnchor="middle" fontWeight="bold">Jan</text>
                <text x="100" y="195" fill="#9ca3af" fontSize="10" textAnchor="middle" fontWeight="bold">Fév</text>
                <text x="180" y="195" fill="#9ca3af" fontSize="10" textAnchor="middle" fontWeight="bold">Mar</text>
                <text x="260" y="195" fill="#9ca3af" fontSize="10" textAnchor="middle" fontWeight="bold">Avr</text>
                <text x="340" y="195" fill="#9ca3af" fontSize="10" textAnchor="middle" fontWeight="bold">Mai</text>
                <text x="420" y="195" fill="#9ca3af" fontSize="10" textAnchor="middle" fontWeight="bold">Juin</text>

                {/* Gradient defines definitions helper */}
                <defs>
                  <linearGradient id="grad-green-saas" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="var(--color-m-green)" />
                    <stop offset="100%" stopColor="#FFFFFF" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* Sizable pie/bar sector breakdowns: custom category distribution bar charts */}
          <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div>
              <h4 className="font-extrabold text-sm text-m-dark-green uppercase">Vivres les plus demandés</h4>
              <p className="text-[10px] text-gray-400 mt-1">Répartition de nos 500 fardes agroalimentaires</p>
            </div>

            <div className="space-y-4 py-4">
              {categoryDistribution.map((cat) => {
                const percentVal = (cat.count / 500) * 100;
                return (
                  <div key={cat.name} className="space-y-1.5">
                    <div className="flex justify-between items-center text-[10px] font-bold text-gray-700">
                      <span>{cat.name} ({cat.count} fardes)</span>
                      <span>{percentVal.toFixed(0)}%</span>
                    </div>
                    {/* Bar tracking wrappers */}
                    <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full"
                        style={{ width: `${percentVal}%`, backgroundColor: cat.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-m-green shrink-0" />
              <p className="text-[10px] text-gray-500 leading-normal"><strong>Mise à jour :</strong> Live local data syncing with simulated transaction caches.</p>
            </div>
          </div>

        </div>

        {/* Global Roles Permission sliders defined by superadmin */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h4 className="font-extrabold text-xs text-m-dark-green uppercase border-b border-gray-100 pb-2 flex items-center space-x-2">
              <Key className="w-4.5 h-4.5 text-m-gold" />
              <span>Droits concédés aux Modérateurs (Admins)</span>
            </h4>
            <p className="text-gray-500">
              Le Super Administrateur contrôle ce que les administrateurs généraux modérateurs sont autorisés à inspecter et valider. Activez ou désactivez ces interrupteurs.
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="flex justify-between items-center">
                <div>
                  <h5 className="font-bold">Gérer les comptes Clients (manageUsers)</h5>
                  <p className="text-[10px] text-gray-400">Suspendre, supprimer ou approuver les fiches clients.</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={permissions.manageUsers}
                  onChange={() => updatePermissions({ ...permissions, manageUsers: !permissions.manageUsers })}
                  className="w-4 h-4 text-m-green border-gray-300 rounded focus:ring-m-green cursor-pointer"
                />
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <h5 className="font-bold">Gérer les marchandises (manageProducts)</h5>
                  <p className="text-[10px] text-gray-400">Évaluer et modifier l'approbation de fraîcherie Chakula Safi.</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={permissions.manageProducts}
                  onChange={() => updatePermissions({ ...permissions, manageProducts: !permissions.manageProducts })}
                  className="w-4 h-4 text-m-green border-gray-300 rounded focus:ring-m-green cursor-pointer"
                />
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <h5 className="font-bold">Fiches de transports (manageOrders)</h5>
                  <p className="text-[10px] text-gray-400">Superviser l'exécution et les fardes du service logistique.</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={permissions.manageOrders}
                  onChange={() => updatePermissions({ ...permissions, manageOrders: !permissions.manageOrders })}
                  className="w-4 h-4 text-m-green border-gray-300 rounded focus:ring-m-green cursor-pointer"
                />
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <h5 className="font-bold">Générer les PDFs de rapports (manageReports)</h5>
                  <p className="text-[10px] text-gray-400 font-normal">Capacité de générer des états financiers.</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={permissions.manageReports}
                  onChange={() => updatePermissions({ ...permissions, manageReports: !permissions.manageReports })}
                  className="w-4 h-4 text-m-green border-gray-300 rounded focus:ring-m-green cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* User Control blocks */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h4 className="font-extrabold text-xs text-m-dark-green uppercase border-b border-gray-100 pb-2">
              Action de Commandements d'urgence RDC
            </h4>
            <p className="text-gray-500">Recherchez et bloquez instantanément un agent ou un grossiste suspectant tout comportement délictueux ou violation sanitaire.</p>
            
            <div className="space-y-3 pt-2">
              <div className="p-3 border border-red-200 bg-red-50 text-red-950 rounded-xl space-y-2">
                <h5 className="font-bold flex items-center space-x-1">
                  <ShieldAlert className="w-4 h-4" /> <span>Suspension Globale Instantanée</span>
                </h5>
                <p className="text-[10px] text-red-800 leading-normal">
                  Cette action gèle la visibilité de toutes les marchandises liées aux coopératives et bloque l'accès à la passerelle de paiement WhatsApp pour les comptes suspendus.
                </p>
              </div>

              {/* Quick simulation trigger actions */}
              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  onClick={() => {
                    toggleUserStatus('user-vendor-demo');
                    showToast("Statut de grossiste démo mis à jour !", "info");
                  }}
                  className="bg-m-dark text-white hover:bg-m-green px-3 py-2 rounded-lg font-bold text-[10px] transition"
                >
                  Suspendre/Activer Grossiste Démo
                </button>
                <button
                  onClick={() => {
                    toggleUserStatus('user-admin-demo');
                    showToast("Statut de modérateur démo mis à jour !", "info");
                  }}
                  className="bg-m-dark text-white hover:bg-m-green px-3 py-2 rounded-lg font-bold text-[10px] transition"
                >
                  Bloquer/Débloquer Admin Démo
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    );
  };

  return (
    <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-10 shadow-sm space-y-8" id="dashboard-suite-main">
      {/* Upper header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-100 pb-6 gap-4">
        <div className="flex items-center space-x-4">
          <img
            src={currentUser.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"}
            alt={currentUser.name}
            className="w-16 h-16 rounded-full object-cover border-4 border-m-green shadow-sm"
            referrerPolicy="no-referrer"
          />
          <div>
            <span className="text-[9px] bg-m-gold text-m-dark tracking-widest font-extrabold uppercase px-2 py-0.5 rounded">
              CONSOLE COMPTE : {currentUser.accountType}
            </span>
            <h2 className="text-xl md:text-2xl font-black text-m-dark-green tracking-tight font-display mt-0.5">
              Bienvenue, {currentUser.name}
            </h2>
            <p className="text-[10px] text-gray-400 font-bold tracking-wide uppercase leading-none mt-1">
              {currentUser.email} • {currentUser.phone}
            </p>
          </div>
        </div>

        {/* Global Exit */}
        <button
          onClick={logout}
          className="flex items-center space-x-1 text-xs font-bold text-red-500 bg-red-50 border border-red-200 py-2 px-4 rounded-xl hover:bg-red-100 transition shadow-sm"
        >
          <Power className="w-4 h-4" />
          <span>Fermer ma session</span>
        </button>
      </div>

      {/* Switching layout panels */}
      {currentUser.accountType === 'client' && <ClientDashboard />}
      {currentUser.accountType === 'vendor' && <VendorDashboard />}
      {currentUser.accountType === 'admin' && <AdminDashboard />}
      {currentUser.accountType === 'superadmin' && <SuperAdminDashboard />}
    </div>
  );
}
