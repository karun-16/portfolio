"use client";

import React from "react";
import { motion } from "framer-motion";

const TIMELINE_EVENTS = [
  { year: "2024", title: "Started Building Seriously", desc: "Started building software projects seriously, moving beyond tutorials." },
  { year: "2025", title: "Founded EnclaveEdge", desc: "Established my own technology startup to formalize product creation." },
  { year: "2025", title: "Launched OffiqShare", desc: "Successfully launched a full-stack file sharing and collaboration platform." },
  { year: "2026", title: "Building OffiqAI", desc: "Developing an AI-powered productivity ecosystem." },
  { year: "2026", title: "Building PharmaLedger", desc: "Creating a healthcare-focused software platform." },
  { year: "Future", title: "Scaling & Expanding", desc: "Scaling products and expanding the EnclaveEdge ecosystem globally." },
];

export default function Timeline() {
  return (
    <section className="py-24 sm:py-32 px-6 md:px-12 lg:px-24 bg-[#050505] border-t border-white/5 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            The Journey
          </h2>
          <p className="text-xl text-white/50 font-light">Milestones, achievements, and the road ahead.</p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-electric-blue/50 via-cyan/20 to-transparent md:-translate-x-1/2" />

          <div className="space-y-12">
            {TIMELINE_EVENTS.map((item, idx) => {
              return (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: 0.1 }}
                  key={idx}
                  className="relative flex items-center justify-start w-full"
                >
                  {/* Timeline Node */}
                  <div className="absolute left-[20px] md:left-1/2 w-4 h-4 rounded-full bg-[#050505] border-2 border-electric-blue -translate-x-1/2 shadow-[0_0_15px_rgba(0,229,255,0.5)] z-10" />

                  {/* Content Card (All on the right) */}
                  <div className="w-[calc(100%-50px)] ml-[50px] md:w-[calc(50%-40px)] md:ml-[calc(50%+40px)] glass p-6 rounded-2xl border border-white/5 hover:border-white/15 transition-colors">
                    <span className="text-electric-blue font-mono font-bold tracking-widest text-sm mb-2 block">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-white/60 text-sm font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
