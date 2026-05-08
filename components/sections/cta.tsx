"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -z-10" />
      
      <div className="container px-4 mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto rounded-[3rem] border border-white/10 bg-white/[0.02] backdrop-blur-xl p-12 md:p-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
            Ready to bring your <span className="text-gradient">vision to life?</span>
          </h2>
          <p className="text-lg md:text-xl text-white/50 mb-12 max-w-2xl mx-auto">
            Let's collaborate on your next project and create something that stands out in the digital landscape.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button size="lg" className="rounded-full px-10 h-16 group">
              Start a Project
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="premium" size="lg" className="rounded-full px-10 h-16">
              Contact Sales
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
