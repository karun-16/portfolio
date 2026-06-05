"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Code2, BrainCircuit, LineChart, Target, Zap, Rocket } from "lucide-react";

const INTERESTS = [
  { icon: LineChart, label: "Data Analytics" },
  { icon: Code2, label: "Software Development" },
  { icon: Target, label: "Product Design" },
  { icon: Rocket, label: "Startup Building" },
  { icon: BrainCircuit, label: "Artificial Intelligence" },
  { icon: Target, label: "Business Strategy" },
  { icon: Zap, label: "Problem Solving" },
];

export default function About() {
  return (
    <section className="min-h-screen bg-[#050505] text-white py-24 sm:py-32 px-6 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-electric-blue/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
        
        {/* Who Am I */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 sm:mb-8">
            Who Am I?
          </h2>
          <div className="prose prose-invert text-base sm:text-lg max-w-none text-white/70 font-light leading-relaxed mb-10 sm:mb-12">
            <p>
              I am a Computer Science Engineering student, aspiring data analyst, software developer, and entrepreneur. My focus is on building products that create value while continuously improving my technical and business skills.
            </p>
          </div>
          
          <h3 className="text-2xl font-semibold mb-6 text-white/90">I enjoy:</h3>
          <div className="flex flex-wrap gap-4">
            {INTERESTS.map((item, idx) => (
              <div key={idx} className="glass px-6 py-3 rounded-full flex items-center gap-3 border border-white/5 hover:border-electric-blue/50 transition-colors cursor-default">
                <item.icon className="w-5 h-5 text-electric-blue" />
                <span className="font-medium text-white/80">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan/10 to-transparent rounded-3xl blur-xl" />
          <div className="glass p-8 sm:p-10 rounded-3xl relative h-full flex flex-col justify-center border-t border-l border-white/10">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 sm:mb-8 border border-white/10">
              <GraduationCap className="w-7 h-7 sm:w-8 sm:h-8 text-cyan" />
            </div>
            
            <p className="text-cyan font-mono tracking-widest text-xs sm:text-sm mb-2 uppercase">Currently Pursuing</p>
            <h3 className="text-2xl sm:text-3xl font-bold mb-2">Bachelor of Technology (B.Tech)</h3>
            <h4 className="text-lg sm:text-xl text-white/70 mb-6 sm:mb-8">Computer Science Engineering</h4>
            
            <div className="mb-8">
              <p className="text-white/50 uppercase tracking-widest text-sm mb-3">Institution</p>
              <p className="text-2xl font-medium">Mohan Babu University</p>
            </div>

            <div>
              <p className="text-white/50 uppercase tracking-widest text-xs sm:text-sm mb-4">Focus Areas</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-white/80 font-light text-sm sm:text-base">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0"/> Data Analytics</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0"/> Software Engineering</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0"/> Artificial Intelligence</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0"/> Database Systems</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0"/> Programming</li>
              </ul>
            </div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
