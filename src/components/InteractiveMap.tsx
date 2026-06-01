"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Coffee, Trees, Briefcase, ShoppingBag, Navigation, MapPin } from "lucide-react";
import { useState } from "react";

interface InteractiveMapProps {
  onClose: () => void;
  property?: any;
}

export function InteractiveMap({ onClose, property }: InteractiveMapProps) {
  const [showWazeToast, setShowWazeToast] = useState(false);
  const [isStreetView, setIsStreetView] = useState(false);
  const [workAddress, setWorkAddress] = useState("");
  const [isRecalculating, setIsRecalculating] = useState(false);

  // Mock data for pins
  const pointsOfInterest = [
    { id: 1, type: "office", label: "Seu Escritório", time: "12 min", mode: "car", icon: Briefcase, top: "25%", left: "75%" },
    { id: 2, type: "park", label: "Parque Reserva", time: "5 min a pé", mode: "walk", icon: Trees, top: "65%", left: "25%" },
    { id: 3, type: "cafe", label: "Café Premium", time: "2 min a pé", mode: "walk", icon: Coffee, top: "75%", left: "55%" },
    { id: 4, type: "shopping", label: "Mall Exclusivo", time: "8 min", mode: "car", icon: ShoppingBag, top: "20%", left: "25%" },
  ];

  const handleWorkAddressChange = (val: string) => {
    setWorkAddress(val);
    if (val.length > 5) {
      setIsRecalculating(true);
      setTimeout(() => {
        setIsRecalculating(false);
        setShowWazeToast(true);
        setTimeout(() => setShowWazeToast(false), 3000);
      }, 1500);
    }
  };

  const mapQuery = property ? `${property.title} ${property.neighborhood || ''} Goiânia` : "Goiânia";
  const dynamicMapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black overflow-hidden flex flex-col font-sans"
    >
      {/* Header Bar - Clean Luxury Style */}
      <div className="absolute top-0 left-0 w-full p-8 flex flex-col sm:flex-row items-center justify-between z-40 bg-gradient-to-b from-black/60 to-transparent gap-6">
        <div className="flex items-center gap-8 w-full sm:w-auto">
          <button 
            onClick={onClose}
            className="flex items-center gap-3 group text-white/70 hover:text-white transition-colors cursor-none"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs tracking-[0.2em] font-medium uppercase font-sans">Voltar ao Imóvel</span>
          </button>
          
          {/* Work Address Input - Minimalist */}
          {!isStreetView && (
            <div className="relative flex-1 sm:min-w-[400px]">
              <input 
                type="text"
                placeholder="Localizar endereço de trabalho..."
                value={workAddress}
                onChange={(e) => handleWorkAddressChange(e.target.value)}
                className="w-full bg-transparent border-b border-white/20 px-0 py-2 text-white text-sm focus:outline-none focus:border-brand-gold transition-all placeholder:text-neutral-600"
              />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-4">
                {isRecalculating && (
                   <div className="w-3 h-3 border border-brand-gold border-t-transparent rounded-full animate-spin" />
                )}
                <Navigation className="w-4 h-4 text-brand-gold/40" />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col items-end gap-1">
          <span className="text-[10px] text-brand-gold font-medium tracking-[0.3em] uppercase">Análise de Conectividade</span>
          <span className="text-[10px] text-white/30 font-light tracking-wide uppercase">{property?.neighborhood || "Goiânia"}, GO • {property?.title || ""}</span>
        </div>
      </div>

      {/* Map Content View */}
      <div className="relative w-full h-full flex-1 bg-[#0a0a0a] overflow-hidden">
        
        {isStreetView ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-10 pointer-events-auto"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!4v1713180000000!6m8!1m7!1sCAoSLEFGMVFpcE5KV3lJZ0tJdVp0WmVxaEJfa0Q3U0hJbV8tTzB3N2N5MjZ2Qm0y!2m2!1d-16.697669!2d-49.2552882!3f170.83!4f-5.46!5f0.7820865974627469" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: "brightness(0.9) contrast(1.1)" }} 
              allowFullScreen={false} 
              loading="lazy" 
            />
          </motion.div>
        ) : (
          <div className="absolute inset-0">
            {/* Clear Dark Mode Map */}
            <motion.div 
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[-5%] pointer-events-none"
              style={{ 
                filter: "grayscale(1) invert(0.92) contrast(1.1) brightness(0.9)", 
                opacity: 0.8
              }}
            >
              <iframe 
                 src={dynamicMapSrc}
                 width="100%" 
                 height="100%" 
                 style={{ border: 0 }} 
                 allowFullScreen={false} 
                 loading="lazy" 
               />
            </motion.div>

            {/* STREET TRACING SVG LAYER (Grid Alignment) */}
            <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none overflow-visible">
              <defs>
                <filter id="subtleGlow">
                  <feGaussianBlur stdDeviation="1.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {pointsOfInterest.map((poi) => (
                <g key={`path-${poi.id}`}>
                  {/* Orthogonal (Street Style) Path */}
                  <motion.path
                    d={`M 50% 50% L 50% ${poi.top} L ${poi.left} ${poi.top}`}
                    stroke={poi.mode === "walk" ? "#10b981" : "#D4AF37"}
                    strokeWidth="1.5"
                    strokeOpacity="0.4"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, delay: 0.5 }}
                    filter="url(#subtleGlow)"
                  />
                  {/* Subtle flow animation */}
                  <motion.circle
                     r="2"
                     fill={poi.mode === "walk" ? "#10b981" : "#D4AF37"}
                     initial={{ offsetDistance: "0%" }}
                     animate={{ offsetDistance: "100%" }}
                     transition={{ repeat: Infinity, duration: 6, delay: Math.random() * 2, ease: "linear" }}
                     style={{ 
                       offsetPath: `path('M 50% 50% L 50% ${poi.top} L ${poi.left} ${poi.top}')`
                     }}
                  />
                </g>
              ))}
            </svg>
          </div>
        )}
        
        {/* Minimalist Jewel Markers */}
        {!isStreetView && pointsOfInterest.map((poi, idx) => (
          <motion.div
            key={poi.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + idx * 0.1 }}
            className="absolute flex flex-col items-center group cursor-none pointer-events-auto z-20"
            style={{ top: poi.top, left: poi.left }}
          >
            <div className="absolute -top-12 px-3 py-1 bg-white border border-neutral-100 rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.1)] transition-all opacity-0 group-hover:opacity-100 group-hover:-top-14">
               <span className="text-[10px] font-bold text-black whitespace-nowrap">{poi.label} • <span className="text-brand-gold">{poi.time}</span></span>
            </div>
            
            <div className="relative">
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${poi.mode === 'walk' ? 'bg-green-500/10 border-green-500/50 text-green-500' : 'bg-brand-gold/10 border-brand-gold/50 text-brand-gold'}`}>
                <poi.icon className="w-4 h-4" />
              </div>
            </div>
          </motion.div>
        ))}

        {/* Central Home Pin - Elegant V */}
        {!isStreetView && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: "spring" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-auto cursor-none z-30"
          >
             <div className="w-12 h-12 bg-white text-black rounded-2xl flex items-center justify-center shadow-[0_10px_30px_rgba(255,255,255,0.2)] border border-neutral-200">
                <span className="font-heading font-black text-xl">V</span>
             </div>
             <div className="mt-3 text-[10px] font-bold tracking-widest text-white uppercase opacity-60">Seu Imóvel</div>
          </motion.div>
        )}
      </div>

      {/* Rota Toast - Minimalist */}
      <AnimatePresence>
        {showWazeToast && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-40 left-1/2 -translate-x-1/2 z-50 bg-white p-4 rounded-2xl shadow-luxury flex items-center gap-4 min-w-[300px]"
          >
            <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold">
               <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-black">Acesso Validado</p>
              <p className="text-[10px] text-neutral-500">Mapeamento sincronizado para {workAddress}.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Footer HUD - Clean Executive Summary */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-0 left-0 w-full p-10 md:px-16 bg-white/[0.02] backdrop-blur-2xl border-t border-white/5 pointer-events-none z-30 flex flex-col gap-8 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
      >
        <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row justify-between items-center gap-12">
          <div className="pointer-events-auto flex-1 text-center lg:text-left">
            <h3 className="text-2xl font-heading font-bold text-white mb-2">Conectividade e Bairro</h3>
            <p className="text-neutral-400 text-sm max-w-xl leading-relaxed">
              {isStreetView 
                ? "Mapeamento imersivo ativo. Verifique a qualidade da vizinhança e ambiente local em tempo real."
                : "Seu estilo de vida sincronizado. Analisamos os trajetos mais eficientes entre o seu novo lar e seus pontos de interesse diários."}
            </p>
          </div>

          {!isStreetView && (
            <div className="flex gap-12 items-center hidden xl:flex">
              <div className="flex flex-col items-center gap-1">
                 <p className="text-[9px] text-neutral-500 uppercase tracking-widest">Caminhabilidade</p>
                 <p className="text-2xl font-heading font-bold text-green-500">9.8</p>
              </div>
              <div className="flex flex-col items-center gap-1">
                 <p className="text-[9px] text-neutral-500 uppercase tracking-widest">Acesso VIP</p>
                 <p className="text-2xl font-heading font-bold text-brand-gold">MÁXIMO</p>
              </div>
            </div>
          )}
          
          <div className="flex flex-col sm:flex-row gap-4 pointer-events-auto shrink-0">
             <button 
               onClick={() => setIsStreetView(!isStreetView)}
               className="px-8 py-4 bg-brand-gold text-black rounded-xl font-bold text-xs tracking-widest transition-all hover:scale-105 shadow-luxury"
             >
               {isStreetView ? "SAIR DO MODO IMERSIVO" : "ENTRAR NO BAIRRO"}
             </button>
             
             {!isStreetView && (
               <button 
                 className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-bold text-xs tracking-widest transition-all"
               >
                 CONSOLIDAR ROTA
               </button>
             )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
