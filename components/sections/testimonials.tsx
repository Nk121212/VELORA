"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    content: "Velora transformed our digital presence. The attention to detail and motion design is simply world-class.",
    author: "Sarah Jensen",
    role: "CEO at NexaStream",
    avatar: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    content: "Working with this theme was a breeze. It's not just a template; it's a complete design system.",
    author: "Michael Chen",
    role: "Design Lead at Orbit",
    avatar: "https://i.pravatar.cc/150?u=michael",
  },
  {
    content: "The futuristic aesthetic and smooth transitions make our portfolio stand out from the competition.",
    author: "Elena Rodriguez",
    role: "Freelance Creative",
    avatar: "https://i.pravatar.cc/150?u=elena",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Client Stories</h2>
            <p className="text-white/60">
              Don't just take our word for it. Hear from the creators and companies
              we've helped elevate.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="p-8 h-full flex flex-col justify-between group hover:bg-white/[0.04] transition-colors">
                <div>
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <Quote className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-lg text-white/80 italic leading-relaxed mb-8">
                    "{testimonial.content}"
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full border border-white/10"
                  />
                  <div>
                    <h4 className="font-bold text-white">{testimonial.author}</h4>
                    <p className="text-xs text-white/40">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
