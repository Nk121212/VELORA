"use client";

import * as React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PortfolioGrid } from "@/components/sections/portfolio";
import { motion } from "framer-motion";

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <section className="pt-40 pb-24">
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl mb-24"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-8">Creative <span className="text-gradient">Case Studies.</span></h1>
            <p className="text-xl text-white/60 leading-relaxed">
              An curated selection of our most impactful work, ranging from
              global brands to ambitious startups.
            </p>
          </motion.div>
          <PortfolioGrid />
        </div>
      </section>
      <Footer />
    </>
  );
}
