"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { FaLinkedin, FaGithub, FaInstagram, FaXTwitter } from "react-icons/fa6";

const SOCIALS = [
  { icon: Mail, label: "Email", href: "mailto:sarma.karunya@gmail.com", val: "sarma.karunya@gmail.com" },
  { icon: Phone, label: "Phone", href: "tel:+919676826098", val: "+91 9676826098" },
  { icon: FaLinkedin, label: "LinkedIn", href: "http://www.linkedin.com/in/mkarunya", val: "mkarunya" },
  { icon: FaGithub, label: "GitHub", href: "https://github.com/karun-16", val: "karun-16" },
  { icon: FaInstagram, label: "Instagram", href: "https://instagram.com/_.karun._16", val: "_.karun._16" },
  { icon: FaXTwitter, label: "X", href: "https://x.com/_karun_16", val: "_karun_16" },
];

export default function Contact() {
  return (
    <section className="py-24 sm:py-32 px-6 md:px-12 lg:px-24 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-8xl font-bold tracking-tighter text-white mb-6 drop-shadow-2xl">
            Let's Build Something <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-cyan">
              Meaningful.
            </span>
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-white/50 font-light max-w-2xl mx-auto">
            Whether it's a product idea, a startup collaboration, or a technical challenge—my inbox is always open.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
          {SOCIALS.map((social, idx) => (
            <motion.a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group glass p-6 rounded-2xl flex flex-col items-center justify-center gap-4 border border-white/5 hover:bg-white/[0.04] hover:border-electric-blue/30 transition-all cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-electric-blue/10 transition-all">
                <social.icon className="w-6 h-6 text-white group-hover:text-electric-blue transition-colors" />
              </div>
              <div className="text-center">
                <p className="text-sm text-white/40 uppercase tracking-widest font-mono mb-1">{social.label}</p>
                <p className="text-white/80 font-medium">{social.val}</p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 sm:mt-32 pt-12 border-t border-white/5 w-full flex flex-col md:flex-row items-center justify-between text-white/30 text-xs sm:text-sm font-mono text-center md:text-left gap-4"
        >
          <p>© {new Date().getFullYear()} Karunya Sarma. All Rights Reserved.</p>
          <p className="mt-4 md:mt-0">Designed & Built by Karunya m</p>
        </motion.div>

      </div>
    </section>
  );
}
