import { useState, useMemo } from 'react';
import { useApp } from '../store/AppContext';
import { Product } from '../types';
import { Search, ShoppingCart, ArrowUpDown, ChevronLeft, ChevronRight, SlidersHorizontal, Eye, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ProductSection() {
  const {
    products,
    addToCart,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery
  } = useApp();

  const [sortBy, setSortBy] = useState<string>('popular');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 12;

  // Selected details modal for product representation
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filter & Search & Sort operations
  const filteredProducts = useMemo(() => {
    // Reset page on filter changes
    return products
      .filter(p => {
        const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
        const matchesSearch = searchQuery 
          ? p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
            p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase())
          : true;
        const isApproved = p.status === 'approved'; // Only show approved products in primary market storefront
        return matchesCategory && matchesSearch && isApproved;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
        if (sortBy === 'popular') return b.salesCount - a.salesCount;
        return 0;
      });
  }, [products, selectedCategory, searchQuery, sortBy]);

  // Adjust page count
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const handlePageChange = (p: number) => {
    setCurrentPage(p);
    document.getElementById('product-display-catalog-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategoryTabClick = (cat: string | null) => {
    setSelectedCategory(cat);
    setCurrentPage(1); // Reset page selection
  };

  const categories = [
    { id: null, name: 'Tous les produits', icon: '' },
    { id: 'Saucisse de boeuf', name: 'Saucisse de boeuf', icon: '' },
    { id: 'Charcuterie', name: 'Charcuterie', icon: '' },
    { id: 'Agneau', name: 'Agneau', icon: '' },
    { id: 'Brochette', name: 'Brochette', icon: '' },
    { id: 'Boeuf', name: 'Boeuf', icon: '' },
    { id: 'Porc', name: 'Porc', icon: '' },
    { id: 'Offal', name: 'Offal', icon: '' },
    { id: 'Poulet', name: 'Poulet', icon: '' },
    { id: 'Poisson', name: 'Poisson', icon: '' },
    { id: 'Mais', name: 'Mais', icon: '' },
    { id: 'Soja', name: 'Soja', icon: '' },
    { id: 'Volaille', name: 'Volaille', icon: '' },
    { id: 'Epices', name: 'Epices', icon: '' }
  ];

  return (
    <section className="py-12" id="product-display-catalog-anchor">
      {/* Filters heading banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-m-dark tracking-tight font-display flex items-center space-x-2">
            <span className="text-m-green">■</span>
            <span>Notre Vitrine Agroalimentaire</span>
          </h2>
          <p className="text-xs text-m-gray font-semibold tracking-wide uppercase mt-1">
            Recherchez et filtrez parmi nos 500 produits certifiés en RDC
          </p>
        </div>

        {/* Sorting and quick status search indicator */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-2 text-xs bg-white border border-gray-200 py-2 px-3 rounded-xl shadow-sm text-m-dark">
            <SlidersHorizontal className="w-4 h-4 text-m-green" />
            <span className="font-bold text-gray-500">Trier par :</span>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent font-bold focus:outline-none cursor-pointer"
            >
              <option value="popular">Meilleures ventes (Gros)</option>
              <option value="price-asc">Prix croissant [USD]</option>
              <option value="price-desc">Prix décroissant [USD]</option>
              <option value="name-asc">Nom (A Z)</option>
            </select>
          </div>
          
          <div className="text-xs font-bold text-m-green bg-m-green/10 px-3 py-2 rounded-xl">
            {filteredProducts.length} produits trouvés
          </div>
        </div>
      </div>

      {/* Grid structure: Left side filters tabs, Right side products grid list */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Side menu lists */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-m-dark-green uppercase tracking-wider border-b border-gray-100 pb-2">
              Filtre rapide
            </h3>
            
            {/* Inline search bar for sidebar navigation support */}
            <div className="relative">
              <input
                type="text"
                placeholder="Filtrer dans la vitrine..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-9 pr-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-m-green focus:bg-white transition"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>

            <div className="flex flex-col space-y-1.5 pt-2">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id || 'all'}
                    onClick={() => handleCategoryTabClick(cat.id)}
                    className={`text-left text-xs font-semibold px-3 py-2.5 rounded-lg transition-all flex items-center justify-between ${
                      isSelected 
                        ? 'bg-m-green text-white shadow-sm font-bold' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-m-green'
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      {cat.icon && <span>{cat.icon}</span>}
                      <span>{cat.name}</span>
                    </span>
                    {isSelected && <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-md">Activé</span>}
                  </button>
                );
              })}
            </div>

            {selectedCategory && (
              <button
                onClick={() => handleCategoryTabClick(null)}
                className="w-full text-center text-[10px] font-bold text-red-500 hover:underline uppercase tracking-wider pt-2 border-t border-gray-100 block"
              >
                Réinitialiser filtre
              </button>
            )}
          </div>

          {/* Quick certificate block */}
          <div className="bg-gradient-to-br from-m-dark-green to-m-dark p-6 rounded-2xl text-white space-y-3 shadow-md relative overflow-hidden">
            <div className="absolute right-2 bottom-2 text-m-gold opacity-10">
              <Star className="w-24 h-24 stroke-[4]" />
            </div>
            <h4 className="font-extrabold text-sm text-m-gold font-display uppercase tracking-wide">
              Chakula Safi Certifié
            </h4>
            <p className="text-[11px] text-gray-300 leading-relaxed">
              Toutes les denrées présentées en vitrine respectent les directives de fraîcheur, de température et de colisage de gros de la plateforme Mashamba.
            </p>
          </div>
        </div>

        {/* Right side products grid view */}
        <div className="lg:col-span-3 space-y-8">
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center space-y-4">
              <div className="bg-gray-50 max-w-max mx-auto p-4 rounded-full text-gray-400">
                <Search className="w-8 h-8" />
              </div>
              <div>
                <p className="font-bold text-gray-700">Aucun produit ne correspond à vos critères</p>
                <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
                  Essayez de modifier votre recherche ou de sélectionner une autre catégorie ci-contre.
                </p>
              </div>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory(null);
                  setCurrentPage(1);
                }}
                className="bg-m-green text-white px-6 py-2 rounded-xl text-xs font-bold transition hover:bg-m-dark-green"
              >
                Afficher tout le catalogue
              </button>
            </div>
          ) : (
            <>
              {/* Product cards grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {paginatedProducts.map((p) => (
                    <motion.div
                      layout
                      key={p.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-m-green bg-white flex flex-col justify-between overflow-hidden transition-all duration-300 h-[380px]"
                      id={`market-card-${p.id}`}
                    >
                      {/* Product Upper photo */}
                      <div className="relative h-44 bg-gray-50 overflow-hidden shrink-0">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-full h-full object-cover transition duration-500 hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 left-3 bg-m-dark-green text-white font-extrabold text-[9px] uppercase tracking-wide px-2.5 py-1 rounded-md shadow-sm">
                          {p.category}
                        </div>
                        {p.salesCount > 150 && (
                          <div className="absolute top-3 right-3 bg-m-gold text-m-dark font-extrabold text-[9px] uppercase tracking-wide px-2.5 py-1 rounded-md shadow-sm flex items-center space-x-1">
                            <span>BEST-SELLER</span>
                          </div>
                        )}
                      </div>

                      {/* Content block */}
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div className="space-y-1">
                          <p className="text-[10px] text-gray-400 font-bold uppercase truncate">
                            Fournisseur : {p.vendorName}
                          </p>
                          <h4 className="font-extrabold text-sm text-m-dark line-clamp-2 h-10 leading-tight">
                            {p.name}
                          </h4>
                          <p className="text-[11px] text-gray-500 line-clamp-2 leading-normal mt-1">
                            {p.description}
                          </p>
                        </div>

                        {/* Interactive trigger box */}
                        <div className="flex items-center justify-between border-t border-gray-100 pt-3 mt-3">
                          <div>
                            <span className="text-[9px] text-gray-400 font-bold uppercase block leading-none">PRIX DE GROS</span>
                            <span className="text-lg font-black text-m-dark-green font-display leading-tight">{p.price} USD</span>
                            <span className="text-[9px] text-gray-400 font-bold block leading-none mt-0.5">l'unité / farde</span>
                          </div>
                          
                          <div className="flex items-center space-x-1.5">
                            <button
                              onClick={() => setSelectedProduct(p)}
                              className="p-2 bg-gray-50 text-gray-500 hover:text-m-green hover:bg-m-green/10 rounded-xl transition"
                              title="Détails"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => addToCart(p, 1)}
                              className="bg-m-green hover:bg-m-dark-green text-white font-extrabold text-xs py-2 px-3 rounded-xl shadow-sm transition flex items-center space-x-1.5"
                            >
                              <ShoppingCart className="w-4 h-4" />
                              <span>Ajouter</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Paginated Navigation Control tabs */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center space-x-2 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-40 transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const pageNum = idx + 1;
                    const isSelected = currentPage === pageNum;
                    
                    // Show dots or pages intelligently to optimize rendering
                    if (totalPages > 6 && Math.abs(currentPage - pageNum) > 2 && pageNum !== 1 && pageNum !== totalPages) {
                      if (pageNum === 2 || pageNum === totalPages - 1) {
                        return <span key={pageNum} className="text-gray-400 text-xs px-1">...</span>;
                      }
                      return null;
                    }

                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`text-xs font-bold w-8 h-8 rounded-lg border transition ${
                          isSelected 
                            ? 'bg-m-green border-m-green text-white font-black' 
                            : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  <button
                    onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-40 transition"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Detailed representation view modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div 
              onClick={() => setSelectedProduct(null)} 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            {/* Modal */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl border border-gray-100 flex flex-col md:flex-row"
            >
              <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-gray-50">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-m-dark-green text-white font-bold text-xs px-3 py-1 rounded-full uppercase">
                  {selectedProduct.category}
                </span>
              </div>
              <div className="p-6 md:p-8 w-full md:w-1/2 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] bg-m-gold/20 text-m-dark-green tracking-widest font-extrabold uppercase px-2.5 py-1 rounded-md block max-w-max mb-3">
                    CHAKULA SAFI CERTIFIED
                  </span>
                  <p className="text-xs text-gray-400 font-bold mb-1">PRODUIT DE GROS SÉLECTIONNÉ</p>
                  <h3 className="text-lg md:text-xl font-extrabold text-m-dark leading-snug">
                    {selectedProduct.name}
                  </h3>
                  
                  <div className="flex items-baseline space-x-1 mt-4">
                    <span className="text-2xl font-black text-m-dark-green font-display">{selectedProduct.price} USD</span>
                    <span className="text-xs text-gray-400 font-bold uppercase">/ farde de gros</span>
                  </div>

                  <p className="text-xs text-gray-500 leading-relaxed mt-4 border-t border-gray-100 pt-4">
                    {selectedProduct.description}
                  </p>

                  <div className="mt-4 bg-gray-50 p-3 rounded-xl space-y-1.5 text-[11px] text-gray-600">
                    <p>📦 <strong>Conditionnement :</strong> Fardes et emballages certifiés</p>
                    <p>💼 <strong>Grossiste :</strong> {selectedProduct.vendorName}</p>
                    <p>📊 <strong>Stock disponible :</strong> {selectedProduct.stock}fardes</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 pt-6 mt-6 border-t border-gray-100">
                  <button
                    onClick={() => {
                      addToCart(selectedProduct, 1);
                      setSelectedProduct(null);
                    }}
                    className="flex-1 bg-m-green hover:bg-m-dark-green text-white py-3 rounded-xl font-bold text-xs text-center transition flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="w-4.5 h-4.5" />
                    <span>Ajouter au panier de gros</span>
                  </button>
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl font-semibold text-xs text-gray-500 transition"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
