import { AppProvider, useApp } from './store/AppContext';
import Header from './components/Header';
import Hero from './components/Hero';
import OfferPanel from './components/OfferPanel';
import CategoryList from './components/CategoryList';
import ProductSection from './components/ProductSection';
import AboutSection from './components/AboutSection';
import TombolaSection from './components/TombolaSection';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import DashboardLayout from './dashboard/DashboardLayout';
import { X, CheckCircle2, AlertTriangle, Info, AlertCircle, Sparkles, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function ApplicationShell() {
  const { route, toasts, removeToast } = useApp();

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Structural Header */}
      <Header />

      {/* Main View Router switch layout */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 md:px-6">
        <AnimatePresence mode="wait">
          {route === 'home' && (
            <motion.div
              key="home-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <Hero />
              <OfferPanel />
              <CategoryList />
              <ProductSection />
              <TombolaSection />
              <AboutSection />
            </motion.div>
          )}

          {route === 'products' && (
            <motion.div
              key="products-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="pt-6"
            >
              <ProductSection />
            </motion.div>
          )}

          {route === 'tombola' && (
            <motion.div
              key="tombola-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="pt-6"
            >
              <TombolaSection />
            </motion.div>
          )}

          {route === 'about' && (
            <motion.div
              key="about-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="pt-6"
            >
              <AboutSection />
            </motion.div>
          )}

          {route === 'dashboard' && (
            <motion.div
              key="dashboard-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="pt-8"
            >
              <DashboardLayout />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Brand Footer */}
      <Footer />

      {/* Auth credentials popups */}
      <AuthModal />

      {/* Floating simulated notifications / Real-time alerts Toast stacking */}
      <div className="fixed bottom-6 left-6 z-200 flex flex-col space-y-3 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: -50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.9 }}
              className="pointer-events-auto bg-white rounded-2xl shadow-xl border border-gray-100 p-4 flex items-start space-x-3 glow-green"
              id={`toast-elem-${toast.id}`}
            >
              {toast.type === 'success' && (
                <CheckCircle2 className="w-5 h-5 text-m-green shrink-0 mt-0.5" />
              )}
              {toast.type === 'warning' && (
                <AlertTriangle className="w-5 h-5 text-m-gold shrink-0 mt-0.5" />
              )}
              {toast.type === 'error' && (
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              )}
              {toast.type === 'info' && (
                <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              )}
              
              <div className="flex-1">
                <p className="text-[11px] font-black tracking-wider text-m-dark-green uppercase">Notification Système</p>
                <p className="text-xs text-gray-600 mt-1 leading-normal font-semibold">{toast.message}</p>
              </div>

              <button
                onClick={() => removeToast(toast.id)}
                className="p-1 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ApplicationShell />
    </AppProvider>
  );
}
