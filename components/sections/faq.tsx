"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary depending on scope, but most small to medium projects are completed within 4-8 weeks.",
  },
  {
    question: "Do you offer maintenance after launch?",
    answer: "Yes, we provide ongoing support and maintenance packages to ensure your digital product stays up-to-date and performs at its best.",
  },
  {
    question: "Can you help with brand strategy as well?",
    answer: "Absolutely. We believe great design starts with a solid foundation. We offer full brand strategy and identity design services.",
  },
  {
    question: "What is your tech stack of choice?",
    answer: "We primarily work with Next.js, React, and Tailwind CSS for frontend, and various headless CMS solutions for content management.",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="border-b border-white/10 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:text-primary transition-colors"
      >
        <span className="text-lg font-bold">{question}</span>
        {isOpen ? <Minus className="w-5 h-5 shrink-0" /> : <Plus className="w-5 h-5 shrink-0" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-white/50 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-surface/30">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
            <p className="text-white/60 mb-8">
              Everything you need to know about working with us. If you have any other questions, feel free to reach out.
            </p>
            <div className="p-8 rounded-3xl bg-primary/5 border border-primary/20">
              <h4 className="font-bold mb-2">Still have questions?</h4>
              <p className="text-sm text-white/50 mb-6">We're here to help you build your dream project.</p>
              <button className="text-primary font-bold hover:underline">Contact Support →</button>
            </div>
          </div>
          <div className="flex flex-col">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} {...faq} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
