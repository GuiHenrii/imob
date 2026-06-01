"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { useState } from "react";

interface HeroSectionProps {
  onStartSimulation: () => void;
}

export function HeroSection({ onStartSimulation }: HeroSectionProps) {
  const [isConceptOpen, setIsConceptOpen] = useState(false);

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background with an extreme dark luxury finish and glowing aura */}
      <div className="absolute inset-0 bg-background z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-surface-hover)_0%,_transparent_100%)] opacity-50" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-gold-glow rounded-full blur-[120px] mix-blend-screen opacity-30" />
      </div>

      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-surface-border bg-surface/50 backdrop-blur-md text-brand-gold text-sm font-medium tracking-wide mb-8 shadow-gold-glow cursor-none"
        >
          <Sparkles className="w-4 h-4" />
          <span>O Futuro do Real Estate</span>
        </motion.div>

        {/* Hero Headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading tracking-tight mb-6 max-w-5xl leading-tight"
        >
          Não compre um imóvel.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-gold to-white">
            Viva a Experiência.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="text-lg md:text-xl text-neutral-400 mb-12 max-w-2xl font-sans"
        >
          O IMOB EXPERIENCE OS™ é o primeiro sistema de Inteligência de Ativos do mundo. 
          Desenhe o seu estilo de vida antes de tomar a decisão mais importante da sua jornada.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <button
            onClick={onStartSimulation}
            className="group relative px-8 py-4 bg-foreground text-background rounded-full font-bold text-lg tracking-wide overflow-hidden transition-all hover:scale-105 active:scale-95 cursor-none"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-gold via-white to-brand-gold opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
            <span className="relative flex items-center gap-3">
              Iniciar Curadoria de Vida
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          
          <button 
            onClick={() => setIsConceptOpen(true)}
            className="px-8 py-4 rounded-full font-medium text-neutral-300 hover:text-brand-gold transition-colors cursor-none"
          >
            Descobrir Conceito
          </button>
        </motion.div>
      </div>

      {/* Concept Modal Overlay */}
      <AnimatePresence>
        {isConceptOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-3xl w-full bg-surface/50 border border-surface-border rounded-3xl p-8 md:p-12 relative overflow-hidden"
            >
              <button 
                onClick={() => setIsConceptOpen(false)}
                className="absolute top-6 right-6 p-2 bg-black/50 hover:bg-white/10 rounded-full transition-colors border border-white/10 cursor-none"
              >
                <X className="w-6 h-6 text-white" />
              </button>
              
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-brand-gold rounded-full blur-[100px] opacity-20 pointer-events-none" />

              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">A Era da <span className="text-brand-gold">Experiência</span></h2>
              
              <div className="space-y-6 text-neutral-300 md:text-lg leading-relaxed mb-10">
                <p>
                  O mercado imobiliário tradicional empurra catálogos intermináveis de paredes e tijolos. Nós acreditamos que a sua decisão de moradia é, na verdade, uma decisão de estilo de vida.
                </p>
                <p>
                  Ao invés de buscar "3 quartos no Setor Marista", o <strong>IMOB EXPERIENCE OS™</strong> inverte a lógica: Você nos diz quem você é, como você vive e o que valoriza. Nossa engenharia processa essas variáveis e materializa as poucas opções matematicamente perfeitas para a sua rotina.
                </p>
                <p className="pl-4 border-l-2 border-brand-gold text-white font-medium italic">
                  "Você não adapta a sua vida ao imóvel. Nós encontramos o imóvel feito para a sua vida."
                </p>
              </div>

              <button 
                onClick={() => {
                  setIsConceptOpen(false);
                  onStartSimulation();
                }}
                className="px-8 py-4 bg-brand-gold text-black rounded-full font-bold tracking-wide transition-all hover:scale-105 active:scale-95 cursor-none"
              >
                Ativar Mapeamento Agora
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative lines / framework */}
      <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-surface-border to-transparent z-10" />
      <div className="absolute top-0 bottom-0 left-8 w-px bg-gradient-to-b from-transparent via-surface-border/50 to-transparent z-0 hidden md:block" />
      <div className="absolute top-0 bottom-0 right-8 w-px bg-gradient-to-b from-transparent via-surface-border/50 to-transparent z-0 hidden md:block" />
    </section>
  );
}
