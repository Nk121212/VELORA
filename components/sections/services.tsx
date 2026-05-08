"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Layout, Code, Sparkles, Smartphone, Palette } from "lucide-react";

const services = [
  {
    title: "UI UX Design",
    description: "Crafting intuitive and beautiful digital experiences that resonate with users.",
    icon: Layout,
  },
  {
    title: "Frontend Development",
    description: "Building fast, responsive, and accessible web applications using modern stacks.",
    icon: Code,
  },
  {
    title: "Branding",
    description: "Creating unique visual identities that tell your story and build trust.",
    icon: Palette,
  },
  {
    title: "Motion Design",
    description: "Bringing interfaces to life with smooth, purposeful animations.",
    icon: Sparkles,
  },
  {
    title: "SaaS Product Design",
    description: "Specialized design for complex software solutions and dashboards.",
    icon: Smartphone,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-surface/30">
      <div className="container px-4 mx-auto">
        <div className="max-w-xl mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Expertise</h2>
          <p className="text-white/60">
            We combine design thinking with technical excellence to deliver
            world-class digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="p-8 h-full group hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-white/50 leading-relaxed">
                  {service.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
