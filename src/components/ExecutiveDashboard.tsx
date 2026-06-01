"use client";

import { motion } from "framer-motion";
import { Star, Map, Clock, Wallet, Home, ArrowUpRight, CheckCircle, Sparkles, ChevronRight, TrendingUp, FileText } from "lucide-react";
import Image from "next/image";
import { useMemo, useState, useEffect } from "react";
import { calculateMatchScore, Property } from "@/data/properties";
import { getProperties } from "@/actions/admin";

interface ExecutiveDashboardProps {
  profileData: any;
  onReset: () => void;
  onOpenProperty: (property: any) => void;
  onOpenMap: () => void;
}

export function ExecutiveDashboard({ profileData, onReset, onOpenProperty, onOpenMap }: ExecutiveDashboardProps) {
  const [propertiesDatabase, setPropertiesDatabase] = useState<Property[]>([]);

  useEffect(() => {
    getProperties().then(data => {
       if (data && data.length > 0) setPropertiesDatabase(data);
    });
  }, []);

  // Dynamic Matching Logic
  const matchedProperties = useMemo(() => {
    if (propertiesDatabase.length === 0) return [];

    if (!profileData) return propertiesDatabase.slice(0,2).map(p => ({...p, matchPercentage: 90}));
    const withScores = propertiesDatabase.map(prop => ({
      ...prop,
      matchPercentage: calculateMatchScore(profileData, prop)
    }));
    // Sort by highest match
    return withScores.sort((a, b) => b.matchPercentage - a.matchPercentage).slice(0, 2);
  }, [profileData, propertiesDatabase]);

  const property1 = matchedProperties[0];
  const property2 = matchedProperties[1];

  if (propertiesDatabase.length === 0) {
    return (
       <div className="w-full min-h-screen flex items-center justify-center bg-black">
          <div className="animate-pulse flex flex-col items-center">
            <div className="w-12 h-12 border-t-2 border-brand-gold rounded-full animate-spin mb-4" />
            <p className="text-brand-gold font-mono text-sm">Carregando Inteligência de Mercado...</p>
          </div>
       </div>
    );
  }

  return (
    <div className="min-h-screen text-foreground pt-12 pb-24 px-6 relative z-10">
      <div className="container mx-auto max-w-7xl">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row items-start justify-between gap-6 mb-16">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border border-green-500/20"
            >
              <CheckCircle className="w-3 h-3" /> Análise Estratégica Concluída
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-heading font-bold mb-2"
            >
              Seu Novo <span className="text-brand-gold">Modo de Vida</span>
            </motion.h1>
            <motion.p 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.2 }}
              className="text-neutral-400 text-lg max-w-2xl"
            >
              Curadoria Inteligente <span className="text-white font-medium">Imob Experience OS™</span> desenvolvida especialmente para o seu perfil exclusivo de investimento.
            </motion.p>
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            onClick={onReset}
            className="px-6 py-3 rounded-full border border-surface-border text-neutral-300 hover:text-white hover:bg-surface transition-all text-sm font-medium bg-black/50"
          >
            Redefinir Filtros
          </motion.button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Stats & Lifestyle */}
          <div className="flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-surface/80 backdrop-blur-md border border-surface-border rounded-3xl p-8 relative overflow-hidden"
            >
              <h3 className="text-xl font-heading font-semibold mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-brand-gold" />
                Sua Rotina Inteligente
              </h3>
              
              <div className="space-y-6">
                <div className="flex justify-between items-end border-b border-surface-border pb-4">
                  <div>
                    <p className="text-sm text-neutral-400 mb-1">Casa ➔ Trabalho</p>
                    <p className="font-medium">{property1?.tags?.work[0].includes('Remoto') ? '0 minutos (Home Office)' : '15 minutos (Via expressa)'}</p>
                  </div>
                  <span className="text-green-400 text-xs font-mono bg-green-400/10 px-2 py-1 rounded">Otimizado</span>
                </div>
                
                <div className="flex justify-between items-end border-b border-surface-border pb-4">
                  <div>
                    <p className="text-sm text-neutral-400 mb-1">Perfil Familiar</p>
                    <p className="font-medium truncate max-w-[150px]">{profileData?.family || "Ideal"}</p>
                  </div>
                  <span className="text-blue-400 text-xs font-mono bg-blue-400/10 px-2 py-1 rounded">Espaço Ideal</span>
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-neutral-400 mb-1">Invesimento de Lifestyle</p>
                    <p className="font-medium">Compatível</p>
                  </div>
                  <span className="text-brand-gold text-xs font-mono bg-brand-gold/10 px-2 py-1 rounded">MATCH</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-surface/80 backdrop-blur-md border border-surface-border rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute -top-10 -right-10 opacity-5 pointer-events-none">
                 <Wallet className="w-48 h-48" />
              </div>
              
              <div className="relative z-10">
                <h3 className="text-xl font-heading font-semibold mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  Market Intelligence
                </h3>

                <div className="space-y-4 mb-6">
                   <div className="bg-black/40 p-4 rounded-2xl border border-white/5 hover:border-brand-gold/30 transition-colors">
                      <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">Cap Rate Médio da Curadoria</p>
                      <div className="flex items-end gap-2">
                        <p className="text-2xl font-mono text-white">0.68<span className="text-sm text-neutral-500">% am</span></p>
                        <span className="text-[10px] text-green-400 bg-green-400/10 px-2 py-0.5 rounded mb-1.5 flex items-center gap-1"><ArrowUpRight className="w-3 h-3"/> Alta Demanda</span>
                      </div>
                   </div>
                   
                   <div className="bg-black/40 p-4 rounded-2xl border border-white/5 hover:border-brand-gold/30 transition-colors">
                      <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">Projeção de Valorização (5 Anos)</p>
                      <p className="text-2xl font-mono text-green-400">+32.4<span className="text-sm text-neutral-500">%</span></p>
                   </div>
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed mb-6 border-l-2 border-brand-gold/50 pl-3 italic">
                  Análise baseada nos planos diretores locais e liquidez histórica para o perfil de renda <strong>{profileData?.income || "Premium"}</strong>.
                </p>

                <button 
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent('open-broker-chat'));
                    alert("Solicitando Dossiê de Investimento avançado. Seu Concierge já foi acionado no chat.");
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-brand-gold hover:text-black border border-white/10 text-white px-4 py-3 rounded-xl text-sm font-bold transition-all z-20 relative cursor-none group"
                >
                  <FileText className="w-4 h-4 group-hover:scale-110 transition-transform" /> Acessar Dossiê Completo
                </button>
              </div>
            </motion.div>
          </div>


          {/* Right Column - Properties */}
          <div className="lg:col-span-2">
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl font-heading font-bold mb-6 flex items-center justify-between"
            >
               Sua Chave de Decisão 
               <span className="text-xs font-sans font-normal text-neutral-400 bg-surface border border-surface-border px-2 py-1 rounded-full hidden sm:inline">
                 {matchedProperties.length} Imóveis Estratégicos Encontrados
               </span>
            </motion.h2>

            <div className="flex flex-col gap-6">
              {matchedProperties.map((prop, idx) => (
                <motion.div
                 key={prop.id}
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.5 + idx*0.1 }}
                 onClick={() => onOpenProperty(prop)}
                 className={`group bg-surface/40 hover:bg-surface border border-surface-border hover:border-brand-gold/50 rounded-3xl overflow-hidden flex flex-col sm:flex-row transition-all duration-300 hover:shadow-gold-glow cursor-none ${idx === 0 ? "sm:min-h-[350px]" : "sm:min-h-[280px]"}`}
                >
                 {/* Image Section */}
                 <div className={`w-full sm:w-[40%] relative h-64 sm:h-full min-h-64 overflow-hidden`}>
                   <motion.div layoutId={`property-image-${prop.id}`} className="absolute inset-0 w-full h-full">
                     <Image 
                       src={prop.image}
                       alt={prop.title}
                       fill
                       sizes="(max-width: 768px) 100vw, 40vw"
                       className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                     />
                     <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/80 sm:block hidden" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent block sm:hidden" />
                   </motion.div>
                   {idx === 0 && (
                     <div className="absolute top-4 left-4 bg-brand-gold text-black text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-2xl z-10">
                       <Sparkles className="w-3 h-3" /> MATCH PERFEITO: {prop.matchPercentage}%
                     </div>
                   )}
                   {idx !== 0 && (
                     <div className="absolute top-4 left-4 bg-black/80 text-white border border-white/20 backdrop-blur-md text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 z-10">
                       <Star className="w-3 h-3 text-brand-gold" /> ALTERNATIVA: {prop.matchPercentage}%
                     </div>
                   )}
                 </div>

                 {/* Content info */}
                 <div className="w-full sm:w-[60%] p-6 sm:p-8 flex flex-col justify-between relative z-10">
                   <div>
                     <p className="text-brand-gold text-sm font-bold tracking-wider mb-2 uppercase">{prop.neighborhood}</p>
                     <h3 className={`font-heading font-bold text-white mb-2 group-hover:text-brand-gold transition-colors ${idx === 0 ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"}`}>
                       {prop.title}
                     </h3>
                     <p className="text-neutral-400 text-sm mb-4">{prop.stats}</p>
                     
                     <div className="space-y-4 mb-6">
                        <div className="flex gap-3">
                          <div className={`w-1 bg-brand-gold rounded-full ${idx === 0 ? "h-auto" : "h-0 opacity-0"}`} />
                          {idx === 0 ? (
                            <p className="text-sm text-neutral-300 leading-relaxed italic border-l border-white/10 pl-3">
                               "{prop.features.incomeReason}"
                            </p>
                          ): (
                            <p className="text-sm text-neutral-400 italic">
                               "{prop.features.workReason}"
                            </p>
                          )}
                        </div>
                     </div>
                   </div>

                   <div className="flex items-center justify-between border-t border-surface-border pt-4 mt-auto">
                     <div>
                       <p className="text-xs text-neutral-500 mb-1">Avaliação Concluída</p>
                       <p className={`font-bold ${idx === 0 ? "text-xl" : "text-lg text-white"}`}>{prop.price}</p>
                     </div>
                     <div className={`w-10 h-10 rounded-full border border-surface-border flex items-center justify-center transition-all ${idx === 0 ? "bg-surface-hover text-white group-hover:bg-brand-gold group-hover:text-black" : "group-hover:text-brand-gold"}`}>
                       {idx === 0 ? <ChevronRight className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                     </div>
                   </div>
                 </div>
               </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Conceptual Footer for Demo */}
      <footer className="mt-24 border-t border-white/5 pt-12 flex flex-col items-center gap-4 text-neutral-600">
        <div className="flex items-center gap-3 opacity-50">
          <div className="w-8 h-[1px] bg-neutral-800" />
          <span className="text-[10px] uppercase tracking-[0.4em] font-mono">Imob Experience Flagship Experience</span>
          <div className="w-8 h-[1px] bg-neutral-800" />
        </div>
        <p className="text-[10px] font-mono uppercase tracking-widest">
          Imob Experience OS™ • Exclusive Deployment
        </p>
      </footer>
    </div>
  );
}
