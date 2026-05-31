import { useApp } from '../store/AppContext';
import { Award, ShieldCheck, HeartHandshake, ArrowUpRight, Tractor, Hotel, Users } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutSection() {
  const { openAuthModal, currentUser } = useApp();

  return (
    <section className="py-16 bg-white rounded-2xl border border-gray-200 p-8 md:p-12 shadow-sm mt-8 space-y-12" id="about-us-section">
      {/* Intro block banner */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center space-x-2 bg-m-gold/15 border border-m-gold/30 px-3 py-1.5 rounded-full text-xs font-bold text-m-dark-green tracking-wide">
            <Award className="w-4 h-4 text-m-gold" />
            <span>EXCELLENCE AGROALIMENTAIRE DRC</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-m-dark-green font-display leading-tight">
            Découvrez l'excellence de <span className="text-m-green italic font-black">Mashamba</span>
          </h2>

          <p className="text-sm text-gray-600 leading-relaxed font-sans">
            Mashamba est une entreprise agroalimentaire primée en République Démocratique du Congo (RDC). Nous nous adressons exclusivement aux secteurs exigeants du <strong>commerce de gros, des opérations minières, de la restauration commerciale (restaurants de luxe, cafés)</strong> et de l'<strong>industrie hôtelière d'envergure</strong>.
          </p>

          <p className="text-sm text-gray-600 leading-relaxed font-sans">
            De la viande bovine d'Ituri et des poissons frais du lac Kivu à la volaille fermière et aux produits céréaliers essentiels à base de maïs et de soja, nous offrons la plus haute qualité sanitaire tout au long de la chaîne de valeur agroalimentaire congolaise. Vivres frais ou secs, nous certifions leur traçabilité absolue.
          </p>

          <div className="bg-m-green/10 border-l-4 border-m-green p-4 rounded-r-xl">
            <p className="text-xs text-m-dark-green font-semibold">
              "Restez informé alors que nous introduisons continuellement de nouveaux produits dans notre catalogue, offrant à nos clients d'Afrique centrale encore plus de variétés de fardes de gros."
            </p>
          </div>

          {!currentUser ? (
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => openAuthModal('register')}
                className="bg-m-green hover:bg-m-dark-green text-white py-3.5 px-6 rounded-xl font-bold font-display text-xs shadow-md transition flex items-center space-x-2"
              >
                <span>Créer un compte Grossiste</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="text-xs font-bold text-m-dark-green/75">
              ✓ Connecté en tant que membre premium Mashamba.
            </div>
          )}
        </div>

        {/* Brand highlights imagery container */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-m-green/20 to-m-gold/10 rounded-3xl transform rotate-3 scale-102" />
          <div className="relative bg-white p-6 md:p-8 rounded-3xl shadow-lg border border-gray-100 space-y-6">
            <h3 className="font-extrabold text-lg text-m-dark-green font-display border-b border-gray-100 pb-3">
              Acteurs majeurs de la Chaîne Agricole
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-xl space-y-2 border border-gray-100">
                <Tractor className="w-6 h-6 text-m-green" />
                <h4 className="font-bold text-xs text-m-dark">Production Directe</h4>
                <p className="text-[10px] text-gray-500 leading-normal">
                  Champs partenaires au Bandundu, élevages en Ituri, pêcheries régulées au Kivu.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl space-y-2 border border-gray-100">
                <Hotel className="w-6 h-6 text-m-green" />
                <h4 className="font-bold text-xs text-m-dark">Réseau HoReCa & Mines</h4>
                <p className="text-[10px] text-gray-500 leading-normal">
                  Logistique optimisée sous chaîne de froid pour les bases minières et hôtels de Kinshasa.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl space-y-2 border border-gray-100">
                <ShieldCheck className="w-6 h-6 text-m-green" />
                <h4 className="font-bold text-xs text-m-dark">Normes Sanitariennes</h4>
                <p className="text-[10px] text-gray-500 leading-normal">
                  Chakula Safi certifie des viandes et intrants de maïs exempts d'additifs nocifs.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl space-y-2 border border-gray-100">
                <Users className="w-6 h-6 text-m-green" />
                <h4 className="font-bold text-xs text-m-dark">Coopératives Locales</h4>
                <p className="text-[10px] text-gray-500 leading-normal">
                  Plus de 50 grossistes agrégés pour accroître les revenus des cultivateurs ruraux.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Wholesalers details requested by user */}
      <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h3 className="font-black text-xl text-m-dark-green font-display">
            Intégration des Grossistes
          </h3>
          <p className="text-xs text-gray-500">
            Rejoignez la plus grande centrale d'achat et de distribution agro-alimentaire de la RDC. Créez un compte marchand et vendez vos récoltes en gros.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4">
          <div className="p-4 border border-m-green/20 rounded-xl bg-m-green/5 space-y-2 relative">
            <span className="absolute top-2 right-2 text-m-green text-xs font-bold">#1</span>
            <h4 className="text-xs font-bold text-m-dark-green">Grossiste Viande</h4>
            <p className="text-[10px] text-gray-500 leading-normal">Vendez du bœuf d'Ituri, cabris du Bandundu et cochons en carcasses entières ou découpes industrielles.</p>
          </div>
          
          <div className="p-4 border border-purple-500/20 rounded-xl bg-purple-500/5 space-y-2 relative">
            <span className="absolute top-2 right-2 text-purple-600 text-xs font-bold">#2</span>
            <h4 className="text-xs font-bold text-purple-900">Grossiste Poisson</h4>
            <p className="text-[10px] text-gray-500 leading-normal">Distribuez du poisson salé de mer, tilapias de rivière et cargaisons de mpiodi de haute marée.</p>
          </div>

          <div className="p-4 border border-amber-500/20 rounded-xl bg-amber-500/5 space-y-2 relative">
            <span className="absolute top-2 right-2 text-amber-600 text-xs font-bold">#3</span>
            <h4 className="text-xs font-bold text-amber-900">Grossiste Volaille</h4>
            <p className="text-[10px] text-gray-500 leading-normal">Ailes et cuisses de poulets conditionnées, dindes entières pour célébrations et œufs en plateaux industriels.</p>
          </div>

          <div className="p-4 border border-blue-500/20 rounded-xl bg-blue-500/5 space-y-2 relative">
            <span className="absolute top-2 right-2 text-blue-600 text-xs font-bold">#4</span>
            <h4 className="text-xs font-bold text-blue-900">Agriculteur de Produits</h4>
            <p className="text-[10px] text-gray-500 leading-normal">Sacs de semoule et farine de maïs extra, graines de soja entières, champignons forestiers et épices de gros.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
