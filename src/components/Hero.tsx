import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../store/AppContext';
import { ArrowLeft, ArrowRight, CheckCircle2, Star } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    title: "Nos produits sont 100% de qualité 100% locale .",
    titleEn: "Our products are 100% local, 100% quality.",
    subtitle: "100% bon pour vous et votre famille",
    subtitleEn: "100% good for you and your family",
    badge: "OFFRE PROMOTIONNELLE",
    badgeEn: "PROMOTIONAL OFFER",
    desc: "Approvisionnement sécurisé pour hôtels, restaurants de luxe, supermarchés et bases de vie minières en RDC ( Kinshasa • Lubumbashi • Goma • Ituri...).",
    descEn: "Secure supply for hotels, luxury restaurants, supermarkets and mining camps in DRC (Kinshasa • Lubumbashi • Goma • Ituri...).",
    cta: "Profiter de l'offre",
    ctaEn: "Grab the offer",
    bg: "https://avatars.mds.yandex.net/get-altay/1246719/2a00000164f5706f2f0fa99bced66030fd59/XXL_height"
  },
  {
    id: 2,
    title: "Chez Mashamba,",
    titleEn: "At Mashamba,",
    subtitle: "Nous croyons que nourrir, c'est aussi aimer soutenir",
    subtitleEn: "We believe that nourishing is also about loving & supporting",
    badge: "GROUPE DE VIANDES",
    badgeEn: "MEAT SELECTION",
    desc: "Rest proche de notre communauté, parce que chaque geste compte chez Mashamba Safi ... et que donner, c'est aussi recevoir",
    descEn: "Stay close to our community, because every gesture counts at Mashamba Safi... and giving is also receiving",
    cta: "Découvrir la boucherie",
    ctaEn: "Explore the butchery",
    bg: "https://www.image2url.com/r2/default/images/1780240792208-a79f3038-c0f9-4043-abbb-341e0d28b318.jpg"
  },
  {
    id: 3,
    title: "Fresh Fish Delivered Daily",
    titleEn: "Fresh Fish Delivered Daily",
    subtitle: "Capitaine & Tilapia Direct From Lake Kivu",
    subtitleEn: "Capitaine & Tilapia Direct From Lake Kivu",
    badge: "MARÉE ET PÊCHE",
    badgeEn: "TIDAL & FRESH FISHERY",
    desc: "Poissons d'eau douce frais transportés sous température contrôlée par fret aérien quotidien jusqu'à Kinshasa.",
    descEn: "Fresh freshwater fish transported under controlled temperature by daily air cargo to Kinshasa.",
    cta: "Voir les arrivages",
    ctaEn: "View arrivals",
    bg: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1920&q=80"
  }
];

export default function Hero() {
  const { setRoute, setSelectedCategory, t } = useApp();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(p => (p + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrent(p => (p + 1) % SLIDES.length);
  };

  const handlePrev = () => {
    setCurrent(p => (p - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleHeroCta = (slideId: number) => {
    if (slideId === 1) {
      setSelectedCategory('mushrooms'); // Category trigger example
    } else if (slideId === 2) {
      setSelectedCategory('Bœuf');
    } else {
      setSelectedCategory('Poisson');
    }
    setRoute('products');
  };

  return (
    <div className="relative w-full h-[380px] md:h-[500px] overflow-hidden bg-m-dark rounded-2xl mt-6 shadow-md border border-gray-200" id="hero-slider-main">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Background image overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${SLIDES[current].bg})` }}
          />
          {/* Creative gradient overlay matching corporate identity styling */}
          <div className="absolute inset-0 bg-gradient-to-r from-m-dark/95 via-m-dark/80 to-transparent" />

          {/* Content Card container */}
          <div className="absolute inset-0 flex items-center px-6 md:px-16 max-w-4xl h-full">
            <div className="space-y-4 text-white">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-2 bg-m-green/20 backdrop-blur-md border border-m-green/30 px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold tracking-widest text-[#9AEB52] uppercase font-display"
              >
                <Star className="w-3.5 h-3.5 text-m-gold fill-current" />
                <span>{t(SLIDES[current].badge, SLIDES[current].badgeEn)}</span>
              </motion.div>

              <div className="space-y-1">
                <motion.h2 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl md:text-4xl lg:text-5xl font-extrabold tracking-tight font-display leading-tight"
                >
                  {t(SLIDES[current].title, SLIDES[current].titleEn)}
                </motion.h2>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg md:text-2xl font-semibold text-m-gold"
                >
                  {t(SLIDES[current].subtitle, SLIDES[current].subtitleEn)}
                </motion.p>
              </div>

              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-xs md:text-sm text-gray-200 mt-2 max-w-xl leading-relaxed font-sans"
              >
                {t(SLIDES[current].desc, SLIDES[current].descEn)}
              </motion.p>

              {/* Badged lists */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="hidden md:flex items-center space-x-6 pt-2 text-xs text-gray-300"
              >
                <span className="flex items-center space-x-1"><CheckCircle2 className="w-4 h-4 text-m-green" /> <span>{t("Contrôle Qualité Chakula Safi", "Chakula Safi Quality Control")}</span></span>
                <span className="flex items-center space-x-1"><CheckCircle2 className="w-4 h-4 text-m-green" /> <span>{t("Livraison de Gros Assurée", "Guaranteed Wholesale Delivery")}</span></span>
                <span className="flex items-center space-x-1"><CheckCircle2 className="w-4 h-4 text-m-green" /> <span>{t("Paiement Pratique WhatsApp", "Convenient WhatsApp Payment")}</span></span>
              </motion.div>

              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="pt-4"
              >
                <button
                  onClick={() => handleHeroCta(SLIDES[current].id)}
                  className="bg-m-green hover:bg-m-dark-green text-white px-8 py-3.5 rounded-xl font-bold font-display text-xs md:text-sm shadow-lg transition transform hover:-translate-y-0.5 cursor-pointer"
                >
                  {t(SLIDES[current].cta, SLIDES[current].ctaEn)}
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide Navigation Selectors */}
      <div className="absolute bottom-6 right-6 flex items-center space-x-3 z-10">
        <button
          onClick={handlePrev}
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white hover:text-m-gold border border-white/20 transition"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex space-x-2">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                current === idx ? 'bg-m-gold w-6' : 'bg-white/40'
              }`}
            />
          ))}
        </div>
        <button
          onClick={handleNext}
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white hover:text-m-gold border border-white/20 transition"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
