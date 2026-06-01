"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronRight, MapPin, Building, Briefcase, Users, LayoutDashboard, Sparkles } from "lucide-react";

interface ExperienceFlowProps {
  onComplete: (data: any) => void;
}

const steps = [
  {
    id: "income",
    title: "Potencial de Investimento",
    subtitle: "Precisamos entender seu perfil para gerar os cenários perfeitos.",
    options: ["Até R$ 10.000", "R$ 10.000 - R$ 25.000", "R$ 25.000 - R$ 50.000", "Acima de R$ 50.000"],
    icon: Building,
  },
  {
    id: "lifestyle",
    title: "Estilo de Trabalho",
    subtitle: "Como é a sua rotina atual?",
    options: ["100% Remoto", "Híbrido Flexível", "Presencial (Escritório)", "Viajo Constantemente"],
    icon: Briefcase,
  },
  {
    id: "family",
    title: "Formação Familiar",
    subtitle: "Quem viverá esta experiência com você?",
    options: ["Solteiro(a)", "Casal", "Família com Filhos", "Pets são prioridade"],
    icon: Users,
  },
  {
    id: "vibe",
    title: "A Vibe Ideal",
    subtitle: "Qual ambiente te inspira mais?",
    options: ["Centro Dinâmico e Urbano", "Natureza e Tranquilidade", "Luxo e Exclusividade", "Comunidade e Convivência"],
    icon: MapPin,
  }
];

export function ExperienceFlow({ onComplete }: ExperienceFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSelect = (option: string) => {
    const newAnswers = { ...answers, [steps[currentStep].id]: option };
    setAnswers(newAnswers);
    
    if (currentStep < steps.length - 1) {
      setTimeout(() => setCurrentStep(prev => prev + 1), 300);
    } else {
      setIsProcessing(true);
      // Simulate highly complex AI generation process
      setTimeout(() => {
        onComplete(newAnswers);
      }, 3500);
    }
  };

   if (isProcessing) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center bg-black text-foreground relative overflow-hidden">
         {/* Deep luxury grid effect */}
         <div className="absolute inset-0 bg-[#0a0a0a]" />
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_transparent_100%)] opacity-50" />
         <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.02)_1px,transparent_1px)] bg-[size:50px_50px] opacity-20" />
         
         <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="relative z-10 flex flex-col items-center"
         >
           <div className="relative mb-12">
             <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="w-40 h-40 border border-white/5 rounded-full flex items-center justify-center relative"
             >
               <motion.div 
                 animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                 transition={{ repeat: Infinity, duration: 2 }}
                 className="absolute inset-0 border-2 border-brand-gold rounded-full"
               />
               <div className="w-32 h-32 border border-white/10 rounded-full flex items-center justify-center">
                  <Sparkles className="w-12 h-12 text-brand-gold animate-pulse" />
               </div>
             </motion.div>
             
             {/* Scanning line animation */}
             <motion.div 
               animate={{ top: ["0%", "100%", "0%"] }}
               transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
               className="absolute left-[-20%] right-[-20%] h-[1px] bg-brand-gold/50 shadow-[0_0_15px_#D4AF37] blur-[1px] z-20"
             />
           </div>
           
           <motion.div
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-center"
           >
             <h2 className="text-4xl font-heading font-bold mb-3 tracking-tight text-white">
               Curadoria Inteligente <span className="text-brand-gold">OS™</span>
             </h2>
             <div className="flex items-center justify-center gap-2 mb-6">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
                <p className="text-brand-gold font-mono text-xs uppercase tracking-[0.2em]">Sincronizando Portfólio Off-Market</p>
             </div>

             <div className="space-y-2 max-w-sm mx-auto">
                <motion.p 
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 0 }}
                  className="text-neutral-400 text-sm italic"
                >
                  Cruzando renda declarada com índices de valorização...
                </motion.p>
                <div className="w-full h-[2px] bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 3.5, ease: "easeInOut" }}
                    className="h-full bg-gradient-to-r from-brand-gold/50 via-brand-gold to-brand-gold/50"
                  />
                </div>
             </div>
           </motion.div>
         </motion.div>
      </div>
    );
  }

  const step = steps[currentStep];

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-background px-6 relative">
      {/* Progress bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-surface">
        <motion.div 
          className="h-full bg-brand-gold"
          initial={{ width: 0 }}
          animate={{ width: `${((currentStep) / steps.length) * 100}%` }}
        />
      </div>

      <div className="w-full max-w-2xl relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-surface border border-surface-border text-brand-gold font-mono text-sm">
                0{currentStep + 1}
              </span>
              <span className="text-surface-border tracking-widest text-sm font-medium uppercase font-sans">
                Análise Passo {currentStep + 1} de {steps.length}
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-white">
              {step.title}
            </h2>
            <p className="text-neutral-400 text-lg mb-10">
              {step.subtitle}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {step.options.map((option, idx) => (
                <button
                  key={option}
                  onClick={() => handleSelect(option)}
                  className="group relative p-6 w-full text-left bg-surface border border-surface-border hover:border-brand-gold/50 rounded-2xl transition-all hover:bg-surface-hover hover:shadow-gold-glow flex flex-col gap-4 overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <step.icon className="w-6 h-6 text-neutral-500 group-hover:text-brand-gold transition-colors" />
                    <div className="w-5 h-5 rounded-full border border-surface-border flex items-center justify-center group-hover:border-brand-gold">
                      {answers[step.id] === option && (
                         <motion.div layoutId="check" className="w-2.5 h-2.5 bg-brand-gold rounded-full" />
                      )}
                    </div>
                  </div>
                  <span className="font-medium text-lg text-neutral-200 group-hover:text-white transition-colors">
                    {option}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
