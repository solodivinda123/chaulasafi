import { useState, useEffect } from 'react';
import { useApp } from '../store/AppContext';
import { Award, Timer, Tickets, Trophy, Zap, AlertCircle, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const REWARDS = [
  { name: 'Bon 50$ Gros', color: '#5DA130', type: 'voucher' },
  { name: 'Livraison Gratuite', color: '#1B1B1B', type: 'free' },
  { name: 'Réduction 25% Volaille', color: '#D4AF37', type: 'discount' },
  { name: 'Boîte de Soja Offerte', color: '#2E6B1B', type: 'free' },
  { name: 'Bon d\'achat 10$', color: '#8BC34A', type: 'voucher' },
  { name: 'Perdu / Réessayer', color: '#7A7A7A', type: 'none' }
];

export default function TombolaSection() {
  const { currentUser, drawTombolaTicket, showToast, openAuthModal } = useApp();
  const [isSpinning, setIsSpinning] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);
  const [ticketCount, setTicketCount] = useState(5);
  const [drawHistory, setDrawHistory] = useState([
    { id: '1', name: 'Alphonse Mutombo', prize: 'Bon d\'achat de 50$ (Gros)', date: 'Il y a 5 min' },
    { id: '2', name: 'Rebecca Mwamba', prize: 'Un carton de Tilapia offert', date: 'Il y a 23 min' },
    { id: '3', name: 'Gédéon Ilunga', prize: 'Réduction de 25% sur la volaille', date: 'Il y a 1 h' },
    { id: '4', name: 'Safi Agrumes Coop', prize: 'Livraison gratuite', date: 'Il y a 3 h' },
  ]);

  // Live countdown states
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 32, seconds: 15 });
  const [showConfetti, setShowConfetti] = useState(false);
  const [wonPrize, setWonPrize] = useState<string | null>(null);

  // Ticking countdown effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(p => {
        if (p.seconds > 0) {
          return { ...p, seconds: p.seconds - 1 };
        } else if (p.minutes > 0) {
          return { ...p, minutes: p.minutes - 1, seconds: 59 };
        } else if (p.hours > 0) {
          return { hours: p.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset countdown timer
          return { hours: 6, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleDraw = () => {
    if (!currentUser) {
      showToast("Veuillez vous connecter pour participer à la Tombola !", "info");
      openAuthModal('login');
      return;
    }

    if (ticketCount <= 0) {
      showToast("Vous n'avez plus de tickets démos pour aujourd'hui.", "warning");
      return;
    }

    if (isSpinning) return;

    setIsSpinning(true);
    setWonPrize(null);
    setShowConfetti(false);

    // Dynamic rotation angle (5 full spins + randomized target segment index)
    const prizeIndex = Math.floor(Math.random() * REWARDS.length);
    const segmentAngle = 360 / REWARDS.length;
    // Aiming center of segment
    const targetAngle = 360 - (prizeIndex * segmentAngle) - (segmentAngle / 2);
    const totalRotation = wheelRotation + 1800 + targetAngle; // 5 spins + angle
    
    setWheelRotation(totalRotation);

    // Stop wheel timeout mechanics
    setTimeout(() => {
      setIsSpinning(false);
      setTicketCount(prev => prev - 1);
      
      const prize = REWARDS[prizeIndex];

      if (prize.type !== 'none') {
        setWonPrize(prize.name);
        setShowConfetti(true);
        showToast(`Félicitations ! Vous venez de remporter : ${prize.name}`, "success");
        
        // Push draw history list
        setDrawHistory(prev => [
          {
            id: Date.now().toString(),
            name: currentUser.name,
            prize: prize.name,
            date: "À l'instant"
          },
          ...prev
        ]);

        // Register in app state logger
        drawTombolaTicket(currentUser.name);
      } else {
        showToast("Dommage, vous êtes tombé sur une case vide. Tentez encore votre chance !", "info");
      }
    }, 4500); // Wait for transit animations to conclude
  };

  return (
    <section className="py-12 bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-gray-200 mt-8" id="tombola-flash-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Descriptions & Countdown widget */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center space-x-1.5 bg-m-gold/15 text-m-dark-green py-1 px-3 rounded-full text-xs font-bold uppercase">
            <Zap className="w-4 h-4 text-m-gold" />
            <span>Événement Spécial</span>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-black text-m-dark-green font-display leading-tight">
              La Tombola Éclair Mashamba
            </h2>
            <p className="text-xs text-m-gray uppercase tracking-widest font-bold">
              SIMULATED TICKETS • FRESH B2B RAFFLES
            </p>
          </div>

          <p className="text-xs text-gray-500 leading-relaxed">
            Chaque achat de gros validé vous rapporte des tickets numériques. Tournez la roue ci-contre pour remporter des bons d'achat de 50$, des cartons de marchandises gratuits ou des frais de transport offerts pour vos livraisons minières ou Hôtels !
          </p>

          {/* Countdown timer UI */}
          <div className="bg-m-dark text-white p-5 rounded-2xl space-y-3 relative overflow-hidden shadow-md">
            <div className="absolute right-3 top-3 text-m-gold/30">
              <Timer className="w-10 h-10 animate-pulse" />
            </div>
            
            <p className="text-[10px] font-bold text-m-gold uppercase tracking-wider">
              Fin du tirage éclair dans :
            </p>

            <div className="flex items-center space-x-4">
              <div className="flex flex-col items-center">
                <span className="text-2xl font-black font-mono tracking-tight bg-white/10 px-3 py-1.5 rounded-lg">
                  {timeLeft.hours.toString().padStart(2, '0')}
                </span>
                <span className="text-[9px] text-gray-400 mt-1 font-bold uppercase">Heures</span>
              </div>
              <span className="text-xl font-bold animate-pulse text-m-gold">:</span>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-black font-mono tracking-tight bg-white/10 px-3 py-1.5 rounded-lg">
                  {timeLeft.minutes.toString().padStart(2, '0')}
                </span>
                <span className="text-[9px] text-gray-400 mt-1 font-bold uppercase">Minutes</span>
              </div>
              <span className="text-xl font-bold animate-pulse text-m-gold">:</span>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-black font-mono tracking-tight bg-white/10 px-3 py-1.5 rounded-lg">
                  {timeLeft.seconds.toString().padStart(2, '0')}
                </span>
                <span className="text-[9px] text-gray-400 mt-1 font-bold uppercase">Secondes</span>
              </div>
            </div>
          </div>

          {/* User information & Tickets statistics */}
          <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-m-green/10 rounded-full text-m-green">
                <Tickets className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-m-dark">Vos tickets restants</p>
                <p className="text-[10px] text-gray-400">Attribués gratuitement en démo</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-m-dark-green font-display bg-white px-3 py-1 pb-1.5 rounded-lg border border-gray-200">
                {currentUser ? ticketCount : '—'}
              </span>
            </div>
          </div>
        </div>

        {/* Center: Simulated Wheel of fortune with CSS spinning rotations */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center relative">
          
          {/* Confetti Simulated Overlay */}
          <AnimatePresence>
            {showConfetti && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-10 pointer-events-none overflow-hidden"
              >
                {/* 20 programmatically floating particles */}
                {Array.from({ length: 15 }).map((_, i) => (
                  <span
                    key={i}
                    className="absolute w-2 h-2 rounded-full animate-bounce"
                    style={{
                      left: `${15 + i * 5}%`,
                      top: `${Math.random() * 80}%`,
                      background: i % 3 === 0 ? '#5DA130' : i % 3 === 1 ? '#D4AF37' : '#1B1B1B',
                      transform: `scale(${0.5 + Math.random()})`,
                      animationDelay: `${i * 0.1}s`,
                      animationDuration: `${1 + Math.random() * 2}s`
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Anchor pointer on top of the Wheel segment */}
          <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[25px] border-t-m-gold z-20 absolute -translate-y-[135px]" />

          {/* Rotatable wheel canvas wrapper */}
          <div 
            className="w-[260px] h-[260px] md:w-[280px] md:h-[280px] rounded-full border-8 border-m-dark shadow-2xl relative flex items-center justify-center overflow-hidden transition-transform duration-[4500ms] ease-out-quint"
            style={{ 
              transform: `rotate(${wheelRotation}deg)`,
              transitionTimingFunction: 'cubic-bezier(0.15, 0.85, 0.35, 1)'
            }}
          >
            {/* SVG Wheel segments canvas */}
            <svg className="w-full h-full transform -rotate-95" viewBox="0 0 100 100">
              {REWARDS.map((r, idx) => {
                const angle = 360 / REWARDS.length;
                const startAngle = idx * angle;
                const endAngle = startAngle + angle;
                
                // Polar coordinates math for SVG sectors drawing
                const rad = Math.PI / 180;
                const x1 = 50 + 50 * Math.cos(startAngle * rad);
                const y1 = 50 + 50 * Math.sin(startAngle * rad);
                const x2 = 50 + 50 * Math.cos(endAngle * rad);
                const y2 = 50 + 50 * Math.sin(endAngle * rad);

                return (
                  <g key={idx}>
                    <path
                      d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`}
                      fill={r.color}
                      className="transition duration-300"
                    />
                    
                    {/* Segment text details centerized */}
                    <text
                      x={50 + 32 * Math.cos((startAngle + angle / 2) * rad)}
                      y={50 + 32 * Math.sin((startAngle + angle / 2) * rad)}
                      fill="#FFFFFF"
                      fontSize="4.2"
                      fontWeight="bold"
                      textAnchor="middle"
                      alignmentBaseline="middle"
                      transform={`rotate(${startAngle + angle / 2} ${50 + 32 * Math.cos((startAngle + angle / 2) * rad)} ${50 + 32 * Math.sin((startAngle + angle / 2) * rad)})`}
                    >
                      {r.name.split(' ')[0]}
                    </text>
                  </g>
                );
              })}
              <circle cx="50" cy="50" r="10" fill="#FFFFFF" />
            </svg>
          </div>

          {/* Spin Trigger Button */}
          <button
            onClick={handleDraw}
            disabled={isSpinning}
            className={`w-14 h-14 rounded-full bg-white text-m-dark-green flex items-center justify-center border-4 border-m-dark font-extrabold text-xs shadow-lg uppercase font-display tracking-widest active:scale-95 transition absolute z-15 select-none ${
              isSpinning ? 'opacity-70 cursor-not-allowed scale-95' : 'hover:scale-105'
            }`}
          >
            {isSpinning ? '...' : 'SPIN'}
          </button>

          {/* Show target Prize Won banner */}
          <AnimatePresence>
            {wonPrize && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="mt-6 bg-m-gold/15 border border-m-gold text-m-dark bg-white rounded-xl py-2 px-4 shadow-sm text-center z-10"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-m-dark-green">CADEAU REMPORTÉ !</p>
                <h4 className="font-extrabold text-xs text-m-green">{wonPrize}</h4>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Simulated Draw leaderboard history */}
        <div className="lg:col-span-3 bg-gray-50 border border-gray-200 p-6 rounded-2xl shadow-sm h-full flex flex-col justify-between space-y-4">
          <div>
            <h3 className="font-bold text-xs text-m-dark-green uppercase tracking-wider border-b border-gray-200 pb-2 flex items-center space-x-1.5">
              <Trophy className="w-4 h-4 text-m-gold inline" />
              <span>Derniers Gagnants</span>
            </h3>

            <div className="space-y-3 mt-4">
              {drawHistory.map((h) => (
                <div key={h.id} className="flex justify-between items-start text-xs border-b border-gray-100 pb-2">
                  <div>
                    <p className="font-black text-gray-800 text-[11px] truncate max-w-[150px]">{h.name}</p>
                    <p className="text-[9px] text-m-green font-bold truncate max-w-[150px]">{h.prize}</p>
                  </div>
                  <span className="text-[9px] text-gray-400 shrink-0">{h.date}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start space-x-1.5 pt-4 text-[10px] text-amber-900 leading-normal">
            <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            <p>
              Toutes les récompenses sont rattachées virtuellement à votre fiche client et utilisables lors de la facturation WhatsApp finale. Autorisées une fois par jour.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
