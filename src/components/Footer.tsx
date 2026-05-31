import { useApp } from '../store/AppContext';
import { Mail, Phone, MapPin, Send, Globe, Star } from 'lucide-react';

export default function Footer() {
  const { setRoute, setSelectedCategory, t } = useApp();

  const handleLinkClick = (routeVal: string, catVal: string | null = null) => {
    setSelectedCategory(catVal);
    setRoute(routeVal);
  };

  return (
    <footer className="bg-m-dark text-white pt-16 pb-8 border-t-4 border-m-gold mt-16" id="footer-brand-contact">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Col 1 Brand details */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-m-green rounded-lg overflow-hidden flex items-center justify-center shadow-md shrink-0">
              <img 
                src="https://equal-amaranth-sjzelaab.edgeone.app/308965532_180455404508038_383325597293230718_n.jpg" 
                alt="Logo" 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h3 className="text-base font-extrabold font-display leading-tight">CHAKULA SAFI</h3>
              <p className="text-[10px] tracking-widest text-m-gold uppercase font-bold leading-none">MASHAMBA</p>
            </div>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed pt-2">
            {t(
              "Première plateforme agroalimentaire B2B de gros en République Démocratique du Congo. Nous livrons des vivres frais d'excellence aux secteurs miniers, hôteliers et de restauration d'Afrique Centrale.",
              "First wholesale B2B agrifood platform in the Democratic Republic of Congo. We deliver fresh food of excellence to the mining, hotel, and catering sectors of Central Africa."
            )}
          </p>
          <div className="flex space-x-3 pt-2">
            {/* Socials handles icons */}
            <a href="https://wa.me/243831700110" target="_blank" rel="noreferrer" className="p-2 bg-white/5 hover:bg-m-green hover:text-white rounded-full text-gray-400 transition">
              <Phone className="w-4 h-4" />
            </a>
            <a href="#facebook" className="p-2 bg-white/5 hover:bg-m-green hover:text-white rounded-full text-gray-400 transition" onClick={(e) => e.preventDefault()}>
              <Star className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2 Quick navigation */}
        <div className="space-y-4">
          <h4 className="font-extrabold text-sm text-m-gold uppercase tracking-wider font-display border-b border-white/10 pb-2">
            {t("Liens Rapides", "Quick Links")}
          </h4>
          <ul className="space-y-2 text-xs text-gray-400 font-semibold">
            <li>
              <button onClick={() => handleLinkClick('home')} className="hover:text-m-green transition">
                {t("Maison", "Home")}
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('about')} className="hover:text-m-green transition">
                {t("À propos de nous", "About Us")}
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('products')} className="hover:text-m-green transition">
                {t("Produits de Gros", "Wholesale Products")}
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('tombola')} className="hover:text-m-green transition">
                {t("Tombola éclair", "Flash Raffle")}
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('dashboard')} className="hover:text-m-green transition">
                {t("Portail Professionnel", "Professional Portal")}
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3 Categories */}
        <div className="space-y-4">
          <h4 className="font-extrabold text-sm text-m-gold uppercase tracking-wider font-display border-b border-white/10 pb-2">
            {t("Gros par Catégorie", "Wholesale by Category")}
          </h4>
          <ul className="space-y-2 text-xs text-gray-400 font-semibold">
            <li>
              <button onClick={() => handleLinkClick('products', 'Poisson')} className="hover:text-m-green transition">
                {t("Poisson & Captiane", "Fish & Capitaine")}
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('products', 'Bœuf')} className="hover:text-m-green transition">
                {t("Boucherie & Bœuf d'Ituri", "Butchery & Ituri Beef")}
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('products', 'Poulet')} className="hover:text-m-green transition">
                {t("Poulet & Cuisses de volaille", "Poulet & Poultry Thighs")}
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('products', 'Maïs, Foufou & Semoule 25kg')} className="hover:text-m-green transition">
                {t("Maïs, Foufou & Semoule 25kg", "Maize, Foufou & Semolina 25kg")}
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('products', 'Poisson séché')} className="hover:text-m-green transition">
                {t("Poisson Séché (Ndakala)", "Dried Fish (Ndakala)")}
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4 Contacts & Addresses */}
        <div className="space-y-4">
          <h4 className="font-extrabold text-sm text-m-gold uppercase tracking-wider font-display border-b border-white/10 pb-2">
            {t("Contactez-nous (RDC)", "Contact Us (DRC)")}
          </h4>
          <div className="space-y-3 text-xs text-gray-400">
            <div className="flex items-start space-x-2.5">
              <MapPin className="w-4.5 h-4.5 text-m-green shrink-0 mt-0.5" />
              <span>Av. de la Boucherie, Gombe, Kinshasa, RDC</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Phone className="w-4 h-4 text-m-green shrink-0" />
              <a href="tel:+243831700110" className="hover:text-m-green transition">+243 831 700 110</a>
            </div>
            <div className="flex items-center space-x-2.5">
              <Mail className="w-4 h-4 text-m-green shrink-0" />
              <span>contact@mashamba.cd</span>
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-[11px] text-gray-500 font-bold">
        <p>
          &copy; 2026 CHAKULA SAFI MASHAMBA. {t("Tous droits réservés.", "All rights reserved.")}
        </p>
        <p className="mt-2 md:mt-0 uppercase tracking-widest text-[#9AEB52]">
          Designed for Congolese Agro-SaaS Excellence
        </p>
      </div>
    </footer>
  );
}
