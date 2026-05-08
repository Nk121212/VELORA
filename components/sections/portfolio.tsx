"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

const projects = [
  {
    title: "NexGen Dashboard",
    category: "UI UX",
    className: "md:col-span-2 md:row-span-2",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Lumina Brand",
    category: "Branding",
    className: "md:col-span-1 md:row-span-1",
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d7?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Sphere App",
    category: "Mobile App",
    className: "md:col-span-1 md:row-span-2",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Vortex Web",
    category: "Development",
    className: "md:col-span-1 md:row-span-1",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  },
];

export function PortfolioGrid() {
  return (
    <section id="portfolio" className="py-24">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-6 md:space-y-0">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Selected Works</h2>
            <p className="text-white/60">
              Exploring the boundaries of digital design through craft and code.
              Each project is a unique journey in innovation.
            </p>
          </div>
          <div className="flex space-x-4">
            <button className="text-sm font-medium hover:text-primary transition-colors">All</button>
            <button className="text-sm font-medium text-white/40 hover:text-white transition-colors">UI UX</button>
            <button className="text-sm font-medium text-white/40 hover:text-white transition-colors">SaaS</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={cn("group relative cursor-pointer overflow-hidden rounded-3xl", project.className)}
            >
              <Card className="h-full border-0 p-0 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                
                <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-xs font-medium text-primary uppercase tracking-widest mb-2 block opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
