"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MapPin, Building, Ruler, Calendar, CheckSquare } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface PropertyImmersionProps {
  property: {
    id: string;
    title: string;
    image: string;
    price: string;
    stats: string;
    neighborhood?: string;
    tour360?: string;
  };
  profileData?: any;
  onClose: () => void;
  onOpenMap?: () => void;
}

export function PropertyImmersion({ property, profileData, onClose, onOpenMap }: PropertyImmersionProps) {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const handleSchedule = () => {
    // 1. Trigger the Visual Bot internally
    window.dispatchEvent(new CustomEvent('open-broker-chat'));
    
    // 2. Feedback visual em vez de redirecionar (Para a Demo)
    alert("Solicitação enviada ao Consultor Especialista. O chat foi aberto para detalhes.");
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[radial-gradient(ellipse_at_top,_#262626_0%,_#000000_100%)] overflow-y-auto text-foreground"
    >
      {/* Navigation */}
      <div className="fixed top-0 left-0 w-full p-6 sm:px-10 flex items-center justify-between z-50 bg-gradient-to-b from-black/80 via-black/50 to-transparent pb-10">
        <button 
          onClick={onClose}
          className="flex items-center gap-2 group hover:opacity-80 transition-opacity text-white drop-shadow-md bg-black/20 px-4 py-2 rounded-full backdrop-blur-md border border-white/10 cursor-none"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium tracking-wide text-sm drop-shadow-md">VOLTAR AO DASHBOARD</span>
        </button>
        <div className="text-sm font-mono tracking-widest text-brand-gold border border-brand-gold/30 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md shadow-2xl">
          MATCH: 99%
        </div>
      </div>

      <div className="min-h-screen flex flex-col pt-24 pb-20 sm:pt-0">
        {/* Full Header Image Section */}
        <div className="relative w-full h-[50vh] sm:h-[80vh]">
          <motion.div 
            layoutId={`property-image-${property.id}`}
            className="w-full h-full relative"
          >
            <Image 
              src={property.image}
              alt={property.title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            {/* Matte gradient overlay over image */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          </motion.div>
          
          <div className="absolute bottom-0 left-0 w-full p-6 sm:p-16 z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl sm:text-6xl md:text-8xl font-bold font-heading mb-4 text-white drop-shadow-2xl"
              >
                {property.title}
              </motion.h1>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap items-center gap-4 text-sm sm:text-base font-sans text-neutral-300"
              >
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-brand-gold"/> {property.neighborhood || "EcoVille Premium"}</span>
                <span className="w-1 h-1 bg-neutral-600 rounded-full" />
                <span>{property.stats}</span>
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-surface/80 backdrop-blur-xl border border-surface-border p-6 rounded-3xl md:min-w-[300px]"
            >
              <p className="text-neutral-400 text-sm mb-1">Valor do Imóvel</p>
              <p className="text-3xl font-bold text-white mb-6">{property.price}</p>
              <button 
                onClick={handleSchedule}
                className="w-full py-4 bg-brand-gold text-black rounded-full font-bold shadow-gold-glow hover:scale-105 transition-transform cursor-none flex justify-center items-center gap-2"
              >
                Agendar Experiência
              </button>
            </motion.div>
          </div>
        </div>

        {/* Content Section */}
        <div className="container mx-auto px-6 sm:px-16 py-16 flex flex-col lg:flex-row gap-16">
          <div className="flex-1">
            <h2 className="text-3xl font-heading font-bold mb-8">Por que este imóvel para você?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-neutral-300">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex gap-4">
                <CheckSquare className="w-6 h-6 text-green-400 shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">Renda Compatível</h4>
                  <p className="text-sm">O investimento analisado compromete menos de 28% da sua renda familiar declarada.</p>
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex gap-4">
                <Building className="w-6 h-6 text-blue-400 shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">Office Ready</h4>
                  <p className="text-sm">Planta configurada com escritório isolado acusticamente, perfeito para seu trabalho remoto.</p>
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex gap-4">
                <Ruler className="w-6 h-6 text-brand-gold shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">Espaço Dimensionado</h4>
                  <p className="text-sm">Metragem perfeitamente distribuída para o tamanho exato da sua família.</p>
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex gap-4">
                <Calendar className="w-6 h-6 text-purple-400 shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">Rotina Otimizada</h4>
                  <p className="text-sm">Localizado a 5 minutos dos serviços essenciais, garantindo mais tempo livre diário.</p>
                </div>
              </div>
            </div>
            
            <p className="text-lg leading-relaxed mt-10 text-neutral-400 max-w-3xl">
              Nossa curadoria rodou mais de 50.000 variáveis e cruzou com seu lifestyle. A arquitetura de interiores com tons sóbrios, esquadrias do chão ao teto e automação completa criam o refúgio urbano exato que você busca, proporcionando tranquilidade sem perder a conexão pulso do centro comercial.
            </p>
          </div>

          <div className="w-full lg:w-[400px] flex flex-col gap-6">
             {/* Gallery preview / Maps preview block */}
             <div className="w-full h-80 rounded-3xl bg-surface border border-surface-border overflow-hidden relative group">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-110 opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                   <h3 className="text-xl font-heading font-bold text-white mb-2">Visão 360°</h3>
                   <button 
                     onClick={() => setIsGalleryOpen(true)}
                     className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold w-fit hover:bg-neutral-200 transition-colors cursor-none"
                   >
                     Explorar Ambientes
                   </button>
                </div>
             </div>

             {/* Map preview block */}
             <div className="w-full h-64 rounded-3xl bg-surface border border-surface-border overflow-hidden relative group">
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-10" />
                <iframe 
                   src={`https://maps.google.com/maps?q=${encodeURIComponent(property.title + " " + (property.neighborhood || "") + " Goiania")}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                   className="absolute inset-0 w-full h-full grayscale opacity-50"
                   style={{ pointerEvents: 'none' }}
                />
                <div className="absolute bottom-6 left-6 right-6 z-20">
                   <h3 className="text-xl font-heading font-bold text-white mb-2">Bairro 3D</h3>
                   <button 
                     onClick={onOpenMap}
                     className="bg-brand-gold text-black px-6 py-2 rounded-full text-sm font-bold w-fit hover:scale-105 transition-transform cursor-none flex items-center gap-2"
                   >
                     <MapPin className="w-4 h-4"/> Entrar no Mapa
                   </button>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* 360 Gallery Modal Overlay */}
      <AnimatePresence>
        {isGalleryOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex flex-col pt-8 pb-12"
          >
            <div className="px-6 flex justify-between items-center mb-6">
               <h2 className="text-2xl font-bold font-heading text-white">Tour do Imóvel</h2>
               <button 
                 onClick={() => setIsGalleryOpen(false)}
                 className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium hover:bg-white/20 transition-colors border border-white/10 cursor-none"
               >
                 <span className="font-mono">FECHAR TOUR</span>
               </button>
            </div>
            
            <div className="flex-1 w-full bg-black relative rounded-t-3xl overflow-hidden shadow-2xl border-t border-white/10">
               {/* 3D Walkthrough Simulator */}
               <iframe 
                 width="100%" 
                 height="100%" 
                 src={(()=>{
                   const t = property.tour360 || "https://my.matterport.com/show/?m=4pYEangv54B";
                   return t.includes('matterport.com') && !t.includes('play=1') ? `${t}&play=1&brand=0&dh=0&guides=0` : t;
                 })()} 
                 frameBorder="0" 
                 allowFullScreen 
                 allow="xr-spatial-tracking; fullscreen"
                 className="absolute inset-0"
               />
               
               {/* Custom Overlay for OS Aesthetics */}
               <div className="absolute top-4 left-6 px-4 py-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-full flex items-center gap-2 pointer-events-none">
                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                 <span className="text-white text-xs font-bold tracking-wider">MOTOR 3D ATIVO</span>
               </div>
            </div>
            <div className="text-center text-neutral-500 text-sm mt-4">
              <span className="animate-pulse">👈 Deslize para explorar 👉</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
