"use client";

import React from "react";
import { motion } from "framer-motion";
import { Building2, ExternalLink } from "lucide-react";

export default function Company() {
  return (
    <section className="py-24 sm:py-32 px-6 md:px-12 lg:px-24 bg-[#050505] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[3rem] overflow-hidden bg-charcoal border border-white/10"
        >
          {/* Animated Background Gradients */}
          <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-electric-blue/20 rounded-full blur-[150px] pointer-events-none" />
          <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-cyan/10 rounded-full blur-[150px] pointer-events-none" />
          
          <div className="relative z-10 p-8 sm:p-12 md:p-24 flex flex-col items-center text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-black/50 border border-white/10 rounded-2xl flex items-center justify-center mb-6 sm:mb-8 backdrop-blur-md">
              <Building2 className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            
            <p className="text-electric-blue font-mono tracking-widest text-sm uppercase mb-6">Founder & Creator</p>
            
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 sm:mb-8">
              EnclaveEdge
            </h2>
            
            <p className="text-lg sm:text-xl md:text-2xl text-white/70 max-w-3xl font-light leading-relaxed mb-10 sm:mb-12">
              EnclaveEdge is a technology startup focused on developing innovative software solutions, AI-powered applications, and digital platforms designed to improve productivity, accessibility, and business efficiency.
            </p>

            <div className="glass p-6 sm:p-8 rounded-2xl max-w-2xl border border-white/10 mb-10 sm:mb-12">
              <p className="text-white/50 uppercase tracking-widest text-xs sm:text-sm mb-3 sm:mb-4">Company Vision</p>
              <p className="text-base sm:text-lg text-white/90 font-medium">
                "To build a portfolio of impactful software products that solve real-world problems across multiple industries."
              </p>
            </div>

            <a
              href="https://enclaveedge.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform duration-300"
            >
              Visit EnclaveEdge
              <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
