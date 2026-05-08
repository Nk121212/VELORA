"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const plans = [
  {
    name: "Starter",
    price: "$499",
    description: "Perfect for individuals and small startups looking for a premium touch.",
    features: ["Single page design", "Responsive layout", "Standard animations", "Email support"],
  },
  {
    name: "Professional",
    price: "$1,499",
    description: "The ultimate choice for growing agencies and established creators.",
    features: ["Up to 5 pages", "Advanced motion system", "Custom interactions", "Priority support", "SEO optimization"],
    popular: true,
  },
  {
    name: "Agency",
    price: "Custom",
    description: "Enterprise-grade solutions for large scale products and systems.",
    features: ["Unlimited pages", "Full design system", "Complex integrations", "24/7 dedicated support", "Strategy consulting"],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Simple Pricing</h2>
          <p className="text-white/60">
            Choose the plan that fits your vision. All plans include our core
            premium design principles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className={plan.popular ? "border-primary/50 relative" : ""}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-[10px] font-bold uppercase tracking-widest rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.price !== "Custom" && <span className="text-white/40 text-sm ml-2">/project</span>}
                  </div>
                  <p className="text-white/50 text-sm mb-8 leading-relaxed">
                    {plan.description}
                  </p>
                  <Button variant={plan.popular ? "default" : "premium"} className="w-full mb-8">
                    Get Started
                  </Button>
                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm text-white/70">
                        <Check className="w-4 h-4 text-primary mr-3 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
