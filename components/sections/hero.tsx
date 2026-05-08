"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const headlines = [
  "Design Experiences",
  "Build The Future",
  "Create Innovation",
];

export function HeroSection() {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % headlines.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[160px] -z-10" />

      <div className="container px-4 mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="text-xs font-medium text-white/70 tracking-wider uppercase">
            Available for new projects
          </span>
        </motion.div>

        <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8">
          <div className="h-[1.2em] relative flex justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={headlines[index]}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute text-gradient"
              >
                {headlines[index]}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="block mt-2">That Feel Premium.</span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Modern portfolio and creative agency theme crafted for next-generation creators, designers, and startups.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <Button size="lg" className="rounded-full px-8 group">
            Start a Project
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button variant="premium" size="lg" className="rounded-full px-8">
            View Portfolio
          </Button>
        </motion.div>
      </div>

      {/* Floating Elements / Decoration */}
      <div className="absolute top-1/2 left-0 w-full h-full -z-20 opacity-30 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="200" cy="400" r="1" fill="white" fillOpacity="0.5" />
          <circle cx="1000" cy="200" r="1" fill="white" fillOpacity="0.5" />
          <circle cx="600" cy="600" r="1" fill="white" fillOpacity="0.5" />
        </svg>
      </div>
    </section>
  );
}
