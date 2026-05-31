import { useApp } from '../store/AppContext';
import { motion } from 'motion/react';
import { ChefHat, ArrowLeftRight } from 'lucide-react';

const CATEGORIES = [
  { id: 'Saucisse de boeuf', name: 'Saucisse de boeuf', icon: '', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=200&auto=format&fit=crop&q=60' },
  { id: 'Charcuterie', name: 'Charcuterie', icon: '', img: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=200&auto=format&fit=crop&q=60' },
  { id: 'Agneau', name: 'Agneau', icon: '', img: 'https://depressed-crimson-pq4glafw.edgeone.app/images.jpg' },
  { id: 'Brochette', name: 'Brochette', icon: '', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=200&auto=format&fit=crop&q=60' },
  { id: 'Boeuf', name: 'Boeuf', icon: '', img: 'https://depressed-crimson-pq4glafw.edgeone.app/images.jpg' },
  { id: 'Porc', name: 'Porc', icon: '', img: 'https://marxist-beige-uvxl6dmn.edgeone.app/38398-0w470h470_Pork_Chops_Pork_From_Aveyron.jpg' },
  { id: 'Offal', name: 'Offal', icon: '', img: 'https://images.unsplash.com/photo-1588168333986-5078647a52e8?w=200&auto=format&fit=crop&q=60' },
  { id: 'Poulet', name: 'Poulet', icon: '', img: 'https://decent-black-v1nz38em.edgeone.app/Fresh_poulet_entier01.jpg' },
  { id: 'Poisson', name: 'Poisson', icon: '', img: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&auto=format&fit=crop&q=60' },
  { id: 'Mais', name: 'Mais', icon: '', img: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=200&auto=format&fit=crop&q=60' },
  { id: 'Soja', name: 'Soja', icon: '', img: 'https://shallow-red-fjgvzsh0.edgeone.app/480758549_657681570118750_8385787729173201124_n.jpg' },
  { id: 'Volaille', name: 'Volaille', icon: '', img: 'https://decent-black-v1nz38em.edgeone.app/Fresh_poulet_entier01.jpg' },
  { id: 'Epices', name: 'Epices', icon: '', img: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=200&auto=format&fit=crop&q=60' }
];

export default function CategoryList() {
  const { selectedCategory, setSelectedCategory, setRoute, products } = useApp();

  const handleCategorySelect = (catId: string) => {
    setSelectedCategory(selectedCategory === catId ? null : catId);
    setRoute('products');
  };

  const calculateCount = (catId: string) => {
    return products.filter(p => p.category === catId && p.status === 'approved').length;
  };

  return (
    <section className="py-10 bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mt-8" id="shop-by-category-section">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-m-dark tracking-tight font-display flex items-center space-x-2">
            <span className="text-m-green">■</span>
            <span>Acheter par Catégorie</span>
          </h2>
          <p className="text-xs text-m-gray font-semibold tracking-wide uppercase mt-1">
            EXPLORE COOKING AND WHOLESALE STAPLES IN CONGO
          </p>
        </div>
        
        {/* Swipe instructions for small touch screens */}
        <div className="flex items-center space-x-1 text-xs text-gray-400 mt-2 md:mt-0 lg:hidden">
          <ArrowLeftRight className="w-4.5 h-4.5" />
          <span>Glissez sur le côté</span>
        </div>
      </div>

      {/* Swipeable responsive circle lists wrapper */}
      <div className="flex items-center gap-6 overflow-x-auto pb-4 pt-1 px-1 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
        {CATEGORIES.map((cat, idx) => {
          const isActive = selectedCategory === cat.id;
          const availableCount = calculateCount(cat.id);

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04, type: 'spring', stiffness: 100 }}
              onClick={() => handleCategorySelect(cat.id)}
              className="flex flex-col items-center cursor-pointer select-none group shrink-0"
              id={`category-round-${cat.id}`}
            >
              {/* Card Circle */}
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center border-4 relative overflow-hidden shadow-sm transition duration-300 ${
                    isActive 
                      ? 'border-m-green bg-m-green/10 glow-green' 
                      : 'border-gray-100 hover:border-m-green bg-gray-50'
                  }`}
                >
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-60 filter saturate-120 hover:scale-110 transition duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Emoji Overlay floating indicator */}
                  {cat.icon && (
                    <span className="absolute text-2xl z-10 transition group-hover:scale-125 duration-300">
                      {cat.icon}
                    </span>
                  )}
                </motion.div>

                {/* Available Quantities Count circle wrapper */}
                <span className="absolute -top-1 -right-1 bg-m-dark-green text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full border border-white">
                  {availableCount}
                </span>
              </div>

              {/* Label */}
              <span className={`text-xs font-black tracking-tight mt-3 text-center transition ${
                isActive ? 'text-m-green font-extrabold' : 'text-gray-800 group-hover:text-m-green'
              }`}>
                {cat.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
