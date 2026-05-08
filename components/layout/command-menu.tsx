"use client";

import * as React from "react";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Layout, Smartphone, Globe, Mail, Home } from "lucide-react";
import { useRouter } from "next/navigation";

export function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback((command: () => void) => {
    setOpen(false);
    command();
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh] p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 bg-surface/90 backdrop-blur-xl shadow-2xl"
          >
            <Command className="flex h-full w-full flex-col overflow-hidden">
              <div className="flex items-center border-b border-white/5 px-4">
                <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
                <Command.Input
                  placeholder="Type a command or search..."
                  className="flex h-14 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-white/40 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
              <Command.List className="max-h-[300px] overflow-y-auto overflow-x-hidden p-2">
                <Command.Empty className="py-6 text-center text-sm text-white/40">No results found.</Command.Empty>
                <Command.Group heading="Navigation" className="px-2 py-3 text-[10px] font-bold uppercase tracking-widest text-white/30">
                  <Command.Item
                    onSelect={() => runCommand(() => router.push("/"))}
                    className="flex cursor-pointer items-center rounded-2xl px-4 py-3 text-sm hover:bg-white/5 aria-selected:bg-white/5 transition-colors"
                  >
                    <Home className="mr-3 h-4 w-4" />
                    <span>Home</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runCommand(() => router.push("#portfolio"))}
                    className="flex cursor-pointer items-center rounded-2xl px-4 py-3 text-sm hover:bg-white/5 aria-selected:bg-white/5 transition-colors"
                  >
                    <Layout className="mr-3 h-4 w-4" />
                    <span>Portfolio</span>
                  </Command.Item>
                </Command.Group>
                <Command.Group heading="Services" className="px-2 py-3 text-[10px] font-bold uppercase tracking-widest text-white/30 border-t border-white/5 mt-2">
                  <Command.Item className="flex cursor-pointer items-center rounded-2xl px-4 py-3 text-sm hover:bg-white/5 aria-selected:bg-white/5 transition-colors">
                    <Globe className="mr-3 h-4 w-4" />
                    <span>Web Development</span>
                  </Command.Item>
                  <Command.Item className="flex cursor-pointer items-center rounded-2xl px-4 py-3 text-sm hover:bg-white/5 aria-selected:bg-white/5 transition-colors">
                    <Smartphone className="mr-3 h-4 w-4" />
                    <span>Mobile App Design</span>
                  </Command.Item>
                </Command.Group>
                <Command.Group heading="Contact" className="px-2 py-3 text-[10px] font-bold uppercase tracking-widest text-white/30 border-t border-white/5 mt-2">
                  <Command.Item className="flex cursor-pointer items-center rounded-2xl px-4 py-3 text-sm hover:bg-white/5 aria-selected:bg-white/5 transition-colors">
                    <Mail className="mr-3 h-4 w-4" />
                    <span>Email Us</span>
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
