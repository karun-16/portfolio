"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/#projects" },
  { label: "Archive", href: "/projects" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-start">
          <div className="glass px-6 py-3 rounded-full flex items-center gap-8 border border-white/10 bg-black/40 backdrop-blur-md">
            {LINKS.map((link, idx) => (
              <a 
                key={idx} 
                href={link.href} 
                className="text-sm font-medium text-white/70 hover:text-white transition-colors uppercase tracking-widest"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Toggle (Hamburger) */}
      <div className="fixed top-6 right-6 z-[60] md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center bg-black/40 backdrop-blur-md"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-2xl flex flex-col items-center justify-center md:hidden"
          >
            <div className="flex flex-col gap-8 text-center">
              {LINKS.map((link, idx) => (
                <motion.a
                  key={idx}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.1 }}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-bold text-white tracking-tight hover:text-electric-blue transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-12 text-white/30 font-mono text-sm uppercase tracking-widest"
            >
              EnclaveEdge
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
