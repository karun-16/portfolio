"use client";

import React from "react";
import { ArrowUpRight, ArrowLeft, Code2 } from "lucide-react";
import { motion } from "framer-motion";

const COMPLETED_PROJECTS = [
  {
    title: "PRIVY",
    category: "Artificial Intelligence / Voice Technology",
    desc: "Privy is a privacy-first offline desktop voice assistant designed to run entirely on-device without cloud dependency. Built using Python and offline speech recognition technologies, it enables voice-driven interactions, system automation, and application control while ensuring user privacy.",
    highlights: ["Offline Speech Recognition", "Privacy-First Architecture", "Voice Command Execution", "Application Launching", "Local AI Interaction", "Modular Assistant Design"],
    tech: "Python, Vosk, Speech Recognition, Desktop Automation",
    repo: "https://github.com/karun-16/privy-offline-voice-assistant",
    badge: "AI Project",
    color: "bg-electric-blue"
  },
  {
    title: "Voice Clap Launcher",
    category: "Mobile Utility Application",
    desc: "Voice Clap Launcher is a smart utility application that leverages audio-triggered interactions to simplify device operations. The project explores clap detection, voice-based triggering, and accessibility-focused interactions to create a more intuitive user experience.",
    highlights: ["Clap Detection System", "Voice-Based Interaction", "Accessibility Focused", "Smart Device Triggering", "Lightweight Utility Design"],
    tech: "Android Development, Java, Mobile Sensors, Audio Processing",
    repo: "https://github.com/karun-16/voice-clap-launcher-",
    badge: "Mobile App",
    color: "bg-orange-500"
  },
  {
    title: "Superstore Revenue Insights",
    category: "Data Analytics",
    desc: "Superstore Revenue Insights is a data analytics project focused on extracting business intelligence from retail sales data. The project analyzes revenue trends, profitability, customer behavior, and business performance metrics to support data-driven decision-making.",
    highlights: ["Business Intelligence Dashboard", "Revenue Analysis", "Sales Trend Identification", "Data Visualization", "Decision Support Analytics"],
    tech: "Power BI, Excel, Data Analytics, Data Visualization",
    repo: "https://github.com/karun-16/Superstore-Revenue-Insights",
    badge: "Data Analytics Project",
    color: "bg-cyan"
  },
  {
    title: "Calculator Application",
    category: "Software Development",
    desc: "A lightweight calculator application developed to perform fundamental arithmetic operations through a clean and user-friendly interface. The project demonstrates core programming concepts, logic implementation, and application design principles.",
    highlights: ["Mathematical Operations", "Interactive Interface", "Clean User Experience", "Programming Fundamentals", "Lightweight Design"],
    tech: "HTML, CSS, JavaScript",
    repo: "https://github.com/karun-16/calculator",
    badge: "Software Project",
    color: "bg-green-500"
  },
  {
    title: "Campus Bridge",
    category: "Education Technology",
    desc: "Campus Bridge is a student-focused platform designed to improve communication, collaboration, and resource sharing within academic environments. The project aims to bridge the gap between students, opportunities, and campus resources through technology.",
    highlights: ["Student-Centric Platform", "Academic Collaboration", "Resource Sharing", "Community Building", "Educational Technology Solution"],
    tech: "Web Development, Database Systems, Frontend Development",
    repo: "https://github.com/karun-16/Campus--Bridge",
    badge: "EdTech Project",
    color: "bg-purple-500"
  }
];

const FUTURE_PRODUCTS = [
  {
    title: "OffiqAI",
    category: "AI Productivity Ecosystem",
    desc: "AI-powered productivity ecosystem focused on workflow automation, intelligent assistance, and workplace efficiency.",
    badge: "Under Development",
    color: "bg-orange-500"
  },
  {
    title: "PharmaLedger",
    category: "Healthcare Technology",
    desc: "Healthcare technology platform designed to modernize pharmaceutical management and digital record systems.",
    badge: "Under Development",
    color: "bg-electric-blue"
  },
  {
    title: "EnclaveOS",
    category: "AI Operating Ecosystem",
    desc: "Next-generation AI operating ecosystem inspired by intelligent digital assistants, designed to serve as the central intelligence layer of the EnclaveEdge ecosystem.",
    badge: "Under Development",
    color: "bg-cyan"
  },
  {
    title: "OffiqConvert",
    category: "Utility Platform",
    desc: "Universal file conversion platform capable of transforming documents, images, audio, video, and other file formats through a simple web interface.",
    badge: "Under Development",
    color: "bg-pink-500"
  },
  {
    title: "OffiqSave",
    category: "Media Utility",
    desc: "Universal social media media-saving platform designed to help users save and manage content from multiple social platforms through a unified experience.",
    badge: "Under Development",
    color: "bg-yellow-500"
  }
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-electric-blue/30 selection:text-white pt-24">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 sm:mb-24"
        >
          <div className="flex items-center gap-4 mb-4 sm:mb-6">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
              <Code2 className="w-6 h-6 sm:w-8 sm:h-8 text-electric-blue" />
            </div>
            <p className="text-electric-blue font-mono tracking-widest text-xs sm:text-sm uppercase">Comprehensive Archive</p>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-4 sm:mb-6">
            All Projects & <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-cyan">
              Future Ecosystem
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/50 max-w-2xl font-light leading-relaxed">
            A complete collection of launched products, offline utilities, open-source work, and the next-generation ecosystem currently in development.
          </p>
        </motion.div>

        {/* Section: Completed Projects */}
        <section className="mb-40">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
              Completed Projects
            </h2>
            <div className="h-[1px] w-full bg-gradient-to-r from-white/20 to-transparent" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {COMPLETED_PROJECTS.map((project, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: (idx % 3) * 0.1 }}
                key={idx}
                className="group relative p-8 rounded-3xl bg-charcoal border border-white/10 overflow-hidden transition-all duration-500 hover:border-white/30 flex flex-col h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-6 gap-4">
                    <p className="text-sm font-medium text-white/50 uppercase tracking-wider line-clamp-2">
                      {project.category}
                    </p>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-black/40 shrink-0 whitespace-nowrap">
                      <div className={`w-2 h-2 rounded-full ${project.color}`} />
                      <span className="text-xs font-medium text-white/80">{project.badge}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                  <p className="text-white/70 text-base font-light mb-8 flex-1 leading-relaxed">
                    {project.desc}
                  </p>
                  
                  <div className="mb-8">
                    <p className="text-xs font-mono text-white/40 mb-3 uppercase tracking-widest">Technologies</p>
                    <p className="text-sm font-medium text-electric-blue">{project.tech}</p>
                  </div>

                  <div className="mb-8">
                    <p className="text-xs font-mono text-white/40 mb-3 uppercase tracking-widest">Highlights</p>
                    <ul className="space-y-2">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-white/80 text-sm font-light">
                          <div className="w-1.5 h-1.5 rounded-full bg-white/20 mt-1.5" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="mt-auto flex items-center justify-center gap-3 w-full py-4 rounded-xl glass border border-white/10 text-white font-medium hover:bg-white hover:text-black transition-all">
                    <Code2 className="w-5 h-5" />
                    <span>View Repository</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section: Future Products */}
        <section className="mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-white/80">
              Future Ecosystem
            </h2>
            <div className="h-[1px] w-full bg-gradient-to-r from-white/20 to-transparent" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FUTURE_PRODUCTS.map((product, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: (idx % 3) * 0.1 }}
                key={idx}
                className="group relative p-8 rounded-3xl bg-[#0F0F0F] border border-dashed border-white/10 overflow-hidden transition-all duration-500 hover:border-white/30 flex flex-col h-full"
              >
                <div className="relative z-10 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-6 gap-4">
                    <p className="text-xs font-medium text-white/40 uppercase tracking-wider line-clamp-1">
                      {product.category}
                    </p>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-black/20 shrink-0 whitespace-nowrap">
                      <div className={`w-2 h-2 rounded-full ${product.color} animate-pulse`} />
                      <span className="text-[10px] font-mono text-white/50 uppercase">{product.badge}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-white/80">{product.title}</h3>
                  <p className="text-white/50 text-base font-light mb-8 flex-1 leading-relaxed">
                    {product.desc}
                  </p>
                  
                  <div className="mt-auto flex items-center justify-center gap-2 w-full py-4 rounded-xl border border-white/5 text-white/30 font-medium cursor-not-allowed">
                    <span>Repository Coming Soon</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
