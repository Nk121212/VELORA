"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";

const posts = [
  {
    title: "The Future of Minimalist UI Design",
    excerpt: "Exploring the shift towards clean, purposeful interfaces in next-gen products.",
    date: "May 12, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Mastering Motion in Modern Web Apps",
    excerpt: "Why smooth transitions are no longer optional for premium digital experiences.",
    date: "May 10, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
  },
];

export function BlogPreview() {
  return (
    <section id="blog" className="py-24">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Journal</h2>
            <p className="text-white/60">
              Thoughts on design, development, and the future of digital craft.
            </p>
          </div>
          <Link href="/blog" className="group flex items-center text-sm font-bold hover:text-primary transition-colors mt-6 md:mt-0">
            View All Posts
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post, idx) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Link href="/blog/post-slug">
                <Card className="group overflow-hidden border-white/5 hover:border-white/10 transition-colors">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center space-x-4 text-xs text-white/30 mb-4 font-medium uppercase tracking-widest">
                      <span className="flex items-center">
                        <Calendar className="mr-1.5 w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center">
                        <Clock className="mr-1.5 w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-white/50 leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
