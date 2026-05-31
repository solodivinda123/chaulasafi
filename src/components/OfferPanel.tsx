import { useApp } from '../store/AppContext';
import { Percent, Boxes, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function OfferPanel() {
  const { setRoute, setSelectedCategory, t } = useApp();

  const cards = [
    {
      id: 'combos',
      title: t('Offres Combinées', 'Combined Offers'),
      tagline: 'Enjoy premium food bundles',
      desc: t('Des assortiments paniers complets de viandes, poissons et épices conçus pour collectivités et familles nombreuses à tarif imbattable.', 'Complete meat, fish, and spice basket assortments designed for organizations and large families at unbeatable prices.'),
      bgColor: 'from-amber-500/10 to-transparent border-amber-500/20',
      iconColor: 'bg-amber-100 text-amber-700',
      icon: Percent,
      action: () => {
        setSelectedCategory('Dried Fish');
        setRoute('products');
      }
    },
    {
      id: 'wholesale',
      title: t('Achat en Gros B2B', 'Wholesale B2B Purchase'),
      tagline: 'Wholesale pricing available',
      desc: t("Idéal pour grossistes, hôtels, restaurants de luxe et cantines minières. Contrats d'approvisionnement sous température contrôlée.", "Ideal for wholesalers, hotels, luxury restaurants, and mining canteens. Controlled-temperature supply contracts."),
      bgColor: 'from-m-green/10 to-transparent border-m-green/20',
      iconColor: 'bg-m-green/10 text-m-dark-green',
      icon: Boxes,
      action: () => {
        setSelectedCategory('Bœuf');
        setRoute('products');
      }
    },
    {
      id: 'flash',
      title: t('Ventes du Week-end', 'Weekend Sales'),
      tagline: 'Limited time discounts',
      desc: t("Déstockage flash à durée limitée sur les denrées périssables fraîches du jour. Prix sacrifiés jusqu'à -30% sur place ou livraison.", "Limited-time flash clearance on fresh perishables of the day. Prices slashed up to -30% for collection or delivery."),
      bgColor: 'from-red-500/10 to-transparent border-red-500/20',
      iconColor: 'bg-red-100 text-red-700',
      icon: Sparkles,
      action: () => {
        setSelectedCategory('Poisson');
        setRoute('products');
      }
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8" id="offer-panel-main">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.03 }}
            onClick={card.action}
            className={`shine-effect cursor-pointer flex flex-col justify-between p-6 bg-gradient-to-br ${card.bgColor} bg-white border border-gray-200 rounded-2xl shadow-sm transition-all duration-300 hover:shadow-md h-[210px]`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className={`p-2.5 rounded-xl ${card.iconColor}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-extrabold text-m-gold uppercase tracking-wider font-display bg-m-gold/10 px-2.5 py-1 rounded-full">
                  {card.tagline.split(' ')[0]} PRO
                </span>
              </div>
              <div>
                <h3 className="text-base font-extrabold text-m-dark leading-tight">
                  {card.title}
                </h3>
                <p className="text-[10px] uppercase font-bold tracking-wider text-m-gray mt-0.5">
                  {card.tagline}
                </p>
                <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1.5 text-xs font-bold text-m-dark-green hover:text-m-green transition pt-2 self-start">
              <span>{t("Commander en ligne", "Order online")}</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
