"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { HeroSection } from "@/components/HeroSection";
import { ExperienceFlow } from "@/components/ExperienceFlow";
import { ExecutiveDashboard } from "@/components/ExecutiveDashboard";
import { MouseFollower } from "@/components/MouseFollower";
import { DigitalBroker } from "@/components/DigitalBroker";
import { PropertyImmersion } from "@/components/PropertyImmersion";
import { InteractiveMap } from "@/components/InteractiveMap";

type AppState = "hero" | "experience" | "dashboard" | "immersion" | "map";

export default function Home() {
  const [appState, setAppState] = useState<AppState>("hero");
  const [profileData, setProfileData] = useState<any>(null);
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    const propId = searchParams.get('prop');
    if (propId) {
      // Carregar dados dos imóveis para encontrar o selecionado
      fetch('/api/properties') // Vou precisar garantir que essa rota retorne todos os imóveis publicamente
        .then(res => res.json())
        .then(data => {
          const property = data.find((p: any) => p.id === propId);
          if (property) {
            setSelectedProperty(property);
            setAppState("immersion");
          }
        })
        .catch(err => console.error("Erro ao carregar imóvel via link:", err));
    }
  }, [searchParams]);

  const handleStartExperience = () => {
    setAppState("experience");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleExperienceComplete = (data: any) => {
    setProfileData(data);
    setAppState("dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setProfileData(null);
    setAppState("hero");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openProperty = (property: any) => {
    setSelectedProperty(property);
    setAppState("immersion");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeProperty = () => {
    setSelectedProperty(null);
    setAppState("dashboard");
  };

  const openMap = () => {
    setAppState("map");
  }

  const closeMap = () => {
    if (selectedProperty) {
      setAppState("immersion");
    } else {
      setAppState("dashboard");
    }
  }

  return (
    <main className="min-h-screen flex flex-col relative w-full bg-[radial-gradient(ellipse_at_top,_#262626_0%,_#000000_100%)] frontend-experience">
      <MouseFollower />
      {appState !== "hero" && appState !== "map" && <DigitalBroker property={selectedProperty} profileData={profileData} />}

      <AnimatePresence mode="wait">
        {appState === "hero" && (
          <motion.div
            key="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="flex-1 w-full"
          >
            <HeroSection onStartSimulation={handleStartExperience} />
          </motion.div>
        )}

        {appState === "experience" && (
          <motion.div
            key="experience"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
            className="flex-1 w-full"
          >
            <ExperienceFlow onComplete={handleExperienceComplete} />
          </motion.div>
        )}

        {appState === "dashboard" && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 w-full"
          >
            <ExecutiveDashboard profileData={profileData} onReset={handleReset} onOpenProperty={openProperty} onOpenMap={openMap} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlays */}
      <AnimatePresence>
        {appState === "immersion" && selectedProperty && (
          <PropertyImmersion property={selectedProperty} profileData={profileData} onClose={closeProperty} onOpenMap={openMap} />
        )}
        {appState === "map" && (
          <InteractiveMap onClose={closeMap} property={selectedProperty} />
        )}
      </AnimatePresence>
    </main>
  );
}

