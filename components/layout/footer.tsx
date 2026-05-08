"use client";

import * as React from "react";
import Link from "next/link";
import { RiTwitterXFill, RiInstagramLine, RiGithubFill } from "react-icons/ri";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="pt-24 pb-12 border-t border-white/5 bg-surface/20">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="text-2xl font-bold tracking-tighter mb-6 block">
              VELORA
            </Link>
            <p className="text-white/50 max-w-sm mb-8 leading-relaxed">
              Crafting premium digital experiences for next-generation creators and startups.
              Based in the digital ether, serving worldwide.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <RiTwitterXFill className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <RiInstagramLine className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <RiGithubFill className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><Link href="#portfolio" className="hover:text-primary transition-colors">Portfolio</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
              <li><Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><a href="mailto:hello@velora.theme" className="flex items-center hover:text-primary transition-colors">hello@velora.theme <ArrowUpRight className="ml-1 w-3 h-3" /></a></li>
              <li><a href="#" className="flex items-center hover:text-primary transition-colors">Book a Call <ArrowUpRight className="ml-1 w-3 h-3" /></a></li>
              <li><span className="block mt-4 text-[10px] uppercase tracking-widest text-white/30 font-bold">Location</span></li>
              <li>San Francisco, CA</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-6 text-xs text-white/30 font-medium">
          <p>© 2026 VELORA. All rights reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
