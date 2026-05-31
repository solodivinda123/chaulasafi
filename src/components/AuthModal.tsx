import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { AccountType, WholesalerType } from '../types';
import { X, Mail, Phone, User, Landmark, ShieldCheck, HelpCircle, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AuthModal() {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authTab,
    login,
    registerUser,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'login' | 'register'>(authTab);

  // Login inputs
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<AccountType | null>(null);

  // Register inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+243');
  const [password, setPassword] = useState('');
  const [accountType, setAccountType] = useState<AccountType>('vendor');
  const [vendorType, setVendorType] = useState<WholesalerType>('produits agricoles');
  const [companyName, setCompanyName] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail) {
      showToast("Veuillez entrer une adresse email valide.", "warning");
      return;
    }
    const success = login(loginEmail, loginPassword, selectedRole || undefined);
    if (success) {
      setLoginEmail('');
      setLoginPassword('');
      setSelectedRole(null);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      showToast("Veuillez remplir tous les champs obligatoires.", "warning");
      return;
    }
    if (!password) {
      showToast("Veuillez renseigner un mot de passe.", "warning");
      return;
    }
    
    if (accountType === 'vendor' && !companyName) {
      showToast("Veuillez renseigner le nom de votre entreprise de gros.", "warning");
      return;
    }

    registerUser({
      name,
      email,
      phone,
      password,
      accountType,
      vendorType: accountType === 'vendor' ? vendorType : undefined,
      companyName: accountType === 'vendor' ? companyName : undefined,
    });

    // Reset inputs
    setName('');
    setEmail('');
    setPhone('+243');
    setPassword('');
    setCompanyName('');
  };

  const handleQuickLogin = (emailAddress: string) => {
    login(emailAddress, 'demoPass123');
  };

  if (!isAuthModalOpen) return null;

  return (
    <div className="fixed inset-0 z-150 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div onClick={closeAuthModal} className="absolute inset-0 bg-m-dark/60 backdrop-blur-sm" />
      
      {/* Modal */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white rounded-3xl overflow-hidden max-w-md w-full relative shadow-2xl border border-gray-100 flex flex-col z-10 max-h-[90vh]"
      >
        {/* Close Button */}
        <button
          onClick={closeAuthModal}
          className="absolute right-4 top-4 p-1.5 hover:bg-gray-100 text-gray-500 rounded-full transition z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Tab Selection */}
        <div className="flex border-b border-gray-100 bg-gray-50">
          <button
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-4 text-center font-bold text-xs uppercase tracking-wider font-display transition ${
              activeTab === 'login'
                ? 'bg-white text-m-dark-green border-b-2 border-m-green'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            Se Connecter
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`flex-1 py-4 text-center font-bold text-xs uppercase tracking-wider font-display transition ${
              activeTab === 'register'
                ? 'bg-white text-m-dark-green border-b-2 border-m-green'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            S'Inscrire
          </button>
        </div>

        <div className="p-6 md:p-8 overflow-y-auto">
          
          {/* Header Title branding */}
          <div className="text-center mb-6">
            <h3 className="font-extrabold text-base text-m-dark-green uppercase tracking-wide leading-tight">
              {activeTab === 'login' ? 'Espace Interne Mashamba' : 'Inscription Grossiste & Admin'}
            </h3>
            <p className="text-[10px] text-gray-400 font-bold tracking-wider mt-1 uppercase">
              CHAKULA SAFI MASHAMBA MARKETPLACE
            </p>
          </div>

          {activeTab === 'login' ? (
            /* LOGIN MODULE */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {selectedRole && (
                <div className={`p-3 rounded-xl border text-[11px] font-bold flex justify-between items-center ${
                  selectedRole === 'superadmin' 
                    ? 'bg-amber-50 border-amber-200 text-amber-900' 
                    : 'bg-purple-50 border-purple-200 text-purple-900'
                }`}>
                  <div className="flex flex-col text-left">
                    <span className="uppercase text-[9.5px] font-extrabold tracking-wider">
                      {selectedRole === 'superadmin' ? 'Accès Super Admin' : 'Accès Administrateur'}
                    </span>
                    <span className="font-medium text-[10px] mt-0.5 text-gray-500 leading-tight">
                      Veuillez entrer l'email et le mot de passe correspondants.
                    </span>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setSelectedRole(null)}
                    className="text-[10px] underline hover:no-underline font-bold text-gray-400 hover:text-gray-600 ml-2 cursor-pointer"
                  >
                    Fermer
                  </button>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-gray-400 uppercase">Adresse Email</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Entrez votre email..."
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-m-green focus:bg-white transition"
                  />
                  <Mail className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <label className="text-[10px] font-extrabold text-gray-400 uppercase">Mot de Passe</label>
                  <span className="text-[10px] text-m-green font-bold">Requis</span>
                </div>
                <div className="relative">
                  <input
                    type="password"
                    required
                    placeholder="Entrez votre mot de passe..."
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-m-green focus:bg-white transition"
                  />
                  <Lock className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-m-green hover:bg-m-dark-green text-white py-3 rounded-xl font-bold font-display text-xs tracking-wider transition shadow-sm mt-4 uppercase"
              >
                SE CONNECTER
              </button>

              <div className="border-t border-gray-100 pt-5 mt-5">
                <p className="text-[10px] font-black tracking-wider text-m-dark uppercase text-center mb-3">
                  COMPTES D'ACCÈS DU PERSONNEL :
                </p>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRole('admin');
                      setLoginEmail('');
                      setLoginPassword('');
                      showToast("Veuillez saisir l'email et le mot de passe administrateur.", "info");
                    }}
                    className={`p-3 border rounded-xl font-bold transition flex flex-col items-center justify-center text-center cursor-pointer ${
                      selectedRole === 'admin'
                        ? 'border-purple-300 bg-purple-100/70 text-purple-950'
                        : 'border-purple-100 bg-purple-50/50 hover:bg-purple-50 hover:border-purple-200 text-purple-900'
                    }`}
                  >
                    <span className="uppercase text-[9px] tracking-wider font-extrabold text-purple-700">ADMINISTRATEUR</span>
                    <span className="font-semibold text-[8px] text-purple-500/80 mt-0.5">Saisir les accès</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRole('superadmin');
                      setLoginEmail('');
                      setLoginPassword('');
                      showToast("Veuillez saisir l'email et le mot de passe super admin.", "info");
                    }}
                    className={`p-3 border rounded-xl font-bold transition flex flex-col items-center justify-center text-center cursor-pointer ${
                      selectedRole === 'superadmin'
                        ? 'border-amber-300 bg-amber-100/70 text-amber-950'
                        : 'border-amber-100 bg-amber-50/50 hover:bg-amber-50 hover:border-amber-200 text-amber-900'
                    }`}
                  >
                    <span className="uppercase text-[9px] tracking-wider font-extrabold text-amber-700">SUPER ADMIN</span>
                    <span className="font-semibold text-[8px] text-amber-600/80 mt-0.5">Saisir les accès</span>
                  </button>
                </div>
              </div>
            </form>
          ) : (
            /* REGISTER MODULE WITH DYNAMIC GROSSISTE TRIGGERED OPTIONS */
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-gray-400 uppercase">Nom Complet</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Marie Kabila..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-m-green focus:bg-white transition"
                  />
                  <User className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-gray-400 uppercase">Adresse Email</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="marie@safi.cd..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-m-green focus:bg-white transition"
                  />
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-gray-400 uppercase">Téléphone (RDC/WhatsApp)</label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    placeholder="+243812345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-m-green focus:bg-white transition"
                  />
                  <Phone className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-gray-400 uppercase">Mot de Passe sécurisé</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    placeholder="Créer votre mot de passe..."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-m-green focus:bg-white transition"
                  />
                  <Lock className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-gray-400 uppercase">Type de Compte</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAccountType('vendor')}
                    className={`p-2 border rounded-xl text-center font-bold text-[10px] transition ${
                      accountType === 'vendor'
                        ? 'border-m-green bg-m-green/10 text-m-dark-green'
                        : 'border-gray-200 hover:bg-gray-50 text-gray-500'
                    }`}
                  >
                    Grossiste
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccountType('admin')}
                    className={`p-2 border rounded-xl text-center font-bold text-[10px] transition ${
                      accountType === 'admin'
                        ? 'border-m-green bg-m-green/10 text-m-dark-green'
                        : 'border-gray-200 hover:bg-gray-50 text-gray-500'
                    }`}
                  >
                    Administrateur
                  </button>
                </div>
              </div>

              {/* Conditional displays when Grossiste accountType selected */}
              {accountType === 'vendor' && (
                <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100 space-y-3 animate-fade-in">
                  <div className="space-y-1">
                    <label className="text-[9px] font-extrabold text-emerald-800 uppercase">Nom de l'Entreprise</label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="Ex: Pêcheries du Congo SAS..."
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-emerald-200 rounded-lg focus:outline-none focus:border-m-green transition"
                      />
                      <Landmark className="absolute left-3 top-2.5 w-4 h-4 text-emerald-600" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-extrabold text-emerald-800 uppercase">Catégorie d'activité</label>
                    <select
                      value={vendorType}
                      onChange={(e) => setVendorType(e.target.value as WholesalerType)}
                      className="w-full bg-white border border-emerald-200 p-2 rounded-lg text-xs font-semibold text-gray-700 focus:outline-none focus:border-m-green cursor-pointer"
                    >
                      <option value="viande">Grossiste Viande</option>
                      <option value="poisson">Grossiste Poisson</option>
                      <option value="volaille">Grossiste Volaille</option>
                      <option value="produits agricoles">Grossiste Produits Agricoles</option>
                    </select>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-m-dark-green hover:bg-m-dark text-white py-3 rounded-xl font-bold font-display text-xs tracking-wider transition shadow-sm mt-3"
              >
                Créer mon compte
              </button>
            </form>
          )}

          {/* Simple alert footer */}
          <div className="mt-5 text-[10px] text-gray-400 text-center flex items-center justify-center space-x-1.5 leading-normal">
            <ShieldCheck className="w-4 h-4 text-m-green shrink-0" />
            <span>Serveurs souverains de la République Démocratique du Congo.</span>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
