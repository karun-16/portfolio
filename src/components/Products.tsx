"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const PRODUCTS = [
  {
    title: "OffiqShare",
    status: "Launched",
    badgeColor: "bg-green-500",
    category: "Productivity",
    description: "A file sharing and collaboration platform for fast, efficient document management.",
    highlights: ["Launched Product", "Full-Stack Web App", "Active Users", "Continuous Updates"],
    link: "https://offiqshare.onrender.com/",
    badgeText: "Live Product"
  },
  {
    title: "OffiqAI",
    status: "Currently Building",
    badgeColor: "bg-orange-500",
    category: "AI Productivity",
    description: "An AI-powered ecosystem designed to automate workflows and maximize daily efficiency.",
    highlights: ["AI Integration", "Workflow Automation", "Productivity Hub", "Ecosystem Focus"],
    badgeText: "In Development"
  },
  {
    title: "PharmaLedger",
    status: "Currently Building",
    badgeColor: "bg-electric-blue",
    category: "Healthcare Tech",
    description: "A healthcare platform built to modernize pharmaceutical management and record keeping.",
    highlights: ["Healthcare Focus", "Digital Records", "Management Tools", "Scalable System"],
    badgeText: "In Development"
  },
  {
    title: "EnclaveOS",
    status: "Currently Building",
    badgeColor: "bg-cyan",
    category: "AI Ecosystem",
    description: "A next-gen AI operating layer unifying productivity, automation, and decision-making.",
    highlights: [
      "AI Assistant Core",
      "Ecosystem Integration",
      "Autonomous Workflows",
      "Multi-Agent Framework"
    ],
    badgeText: "In Development"
  },
];

export default function Products() {
  return (
    <section id="projects" className="min-h-screen bg-[#050505] text-white py-32 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Featured Products
          </h2>
          <div className="h-[1px] w-full bg-gradient-to-r from-white/20 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((project, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1 }}
              key={idx}
              className="group relative p-8 rounded-3xl bg-charcoal border border-white/10 overflow-hidden transition-all duration-500 hover:border-electric-blue/40 flex flex-col h-full"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-6 gap-4">
                  <p className="text-sm font-medium text-white/50 uppercase tracking-wider line-clamp-1">
                    {project.category}
                  </p>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-black/40 shrink-0 whitespace-nowrap">
                    <div className={`w-2 h-2 rounded-full ${project.badgeColor} animate-pulse`} />
                    <span className="text-xs font-medium text-white/80">{project.badgeText}</span>
                  </div>
                </div>

                <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
                <p className="text-white/70 text-lg font-light mb-8 flex-1">{project.description}</p>
                
                <div className="mb-8">
                  <p className="text-sm font-mono text-white/40 mb-3 uppercase tracking-widest">Highlights</p>
                  <ul className="space-y-2">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-white/80 text-sm font-light">
                        <div className="w-1.5 h-1.5 rounded-full bg-white/20 mt-1.5" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {project.link ? (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-auto flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-white text-black font-semibold hover:scale-[1.02] transition-transform">
                    <span>View Platform</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                ) : (
                  <div className="mt-auto flex items-center justify-center gap-2 w-full py-4 rounded-xl glass border border-white/10 text-white/50 font-medium cursor-not-allowed">
                    <span>In Active Development</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 flex justify-center"
        >
          <a href="/projects" className="group px-8 py-4 glass border border-white/20 text-white font-semibold rounded-full hover:bg-white/5 hover:border-white/40 transition-all duration-300 flex items-center gap-3">
            <span>Explore All Projects & Future Ecosystem</span>
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
