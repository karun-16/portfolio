"use client";

import React from "react";
import { motion } from "framer-motion";

const SKILL_CATEGORIES = [
  {
    title: "Programming",
    skills: ["Python", "JavaScript", "HTML", "CSS", "SQL", "Rust"],
  },
  {
    title: "Data Analytics",
    skills: ["Data Cleaning", "Data Visualization", "Data Interpretation", "Excel", "Power BI", "Analytics Fundamentals"],
  },
  {
    title: "Software Development",
    skills: ["Frontend Development", "Backend Development", "API Integration", "Database Design", "Version Control", "GitHub"],
  },
  {
    title: "AI & Automation",
    skills: ["Prompt Engineering", "AI Workflows", "AI Product Development", "Automation Systems"],
  },
  {
    title: "Business & Entrepreneurship",
    skills: ["Product Development", "Startup Building", "Strategic Planning", "Problem Solving", "Leadership"],
  },
];

export default function Skills() {
  return (
    <section className="py-24 sm:py-32 px-6 md:px-12 lg:px-24 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange-glow/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Technical Arsenal
          </h2>
          <div className="h-[1px] w-full bg-gradient-to-r from-white/20 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1 }}
              key={idx}
              className="glass p-8 rounded-3xl border border-white/10 hover:border-white/20 transition-colors"
            >
              <h3 className="text-2xl font-bold mb-6 text-white">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-4 py-2 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
