"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export function MouseFollower() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  // Hide default cursor on desktop for better immersion
  useEffect(() => {
    document.body.style.cursor = 'none';
    const interactables = document.querySelectorAll('button, a, input, select, [role="button"]');
    
    interactables.forEach(el => {
      (el as HTMLElement).style.cursor = 'none';
    });

    return () => {
      document.body.style.cursor = 'auto';
      interactables.forEach(el => {
        (el as HTMLElement).style.cursor = 'auto';
      });
    }
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-gold/60 pointer-events-none z-[9999] flex items-center justify-center mix-blend-difference hidden md:flex"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
      </motion.div>
      
      {/* Soft glow following cursor */}
      <motion.div
        className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-gold-glow pointer-events-none z-0 blur-[100px] mix-blend-screen hidden md:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
    </>
  );
}
