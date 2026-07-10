"use client";
import { motion } from "motion/react";

const projects = [
  {
    name: "Extracta AI",
    year: "2023",
    desc: "AI-powered data cataloging solution built on AWS Lambda and S3. Automatically extracts metadata and structures datasets using AI services.",
    tags: ["AWS", "Lambda", "S3", "AI", "Python"],
    award: "🏆 1st Place — Seattle ACM",
    github: "https://github.com/supraj-reddy",
    color: "from-sky-400/10 to-purple-400/10",
    borderHover: "hover:border-sky-400/40",
  },
  {
    name: "Cloud Storms",
    year: "2023",
    desc: "Full-stack airline pilot recruitment platform built with C# and .NET. Designed and delivered as a team project over two months.",
    tags: ["C#", ".NET", "SQL", "Azure"],
    github: null,
    color: "from-indigo-400/10 to-sky-400/10",
    borderHover: "hover:border-indigo-400/40",
  },
  {
    name: "Home Price Prediction",
    year: "2023",
    desc: "Machine learning model for predicting residential home prices. Deployed as an interactive AWS demo for Seattle University's Cloud Club.",
    tags: ["Python", "scikit-learn", "AWS", "ML"],
    github: null,
    color: "from-green-400/10 to-sky-400/10",
    borderHover: "hover:border-green-400/40",
  },
  {
    name: "RDT 3.0 — Reliable Data Transfer",
    year: "2023",
    desc: "From-scratch implementation of the RDT 3.0 protocol over UDP using Python's socket library. Handles packet loss, corruption, and reordering.",
    tags: ["Python", "Networking", "UDP", "Sockets"],
    github: "https://github.com/supraj-reddy",
    color: "from-orange-400/10 to-red-400/10",
    borderHover: "hover:border-orange-400/40",
  },
  {
    name: "Distance Vector Routing",
    year: "2023",
    desc: "Python simulation of the Bellman-Ford distance vector routing algorithm. Demonstrates distributed routing across a dynamic network topology.",
    tags: ["Python", "Algorithms", "Networks"],
    github: "https://github.com/supraj-reddy",
    color: "from-purple-400/10 to-pink-400/10",
    borderHover: "hover:border-purple-400/40",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sky-400 text-sm font-mono mb-3">02. work</p>
          <h2 className="text-4xl md:text-5xl font-bold">Projects</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className={`glass ${p.borderHover} transition-all duration-300 p-6 flex flex-col gap-4 relative overflow-hidden group`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
              />

              <div className="relative z-10 flex flex-col gap-4 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-base leading-snug">{p.name}</h3>
                    <span className="text-white/40 text-xs font-mono">{p.year}</span>
                  </div>
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/30 hover:text-sky-400 transition-colors flex-none"
                      aria-label="GitHub"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.4.6.1.82-.26.82-.58v-2.02c-3.34.72-4.04-1.6-4.04-1.6-.54-1.38-1.33-1.75-1.33-1.75-1.08-.74.08-.72.08-.72 1.2.08 1.82 1.22 1.82 1.22 1.07 1.83 2.8 1.3 3.48 1 .1-.78.42-1.3.76-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.3.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.28-1.55 3.28-1.23 3.28-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.9 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.3c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </a>
                  )}
                </div>

                {p.award && (
                  <span className="text-xs text-yellow-300/80 font-mono">{p.award}</span>
                )}

                <p className="text-sm text-white/60 leading-relaxed flex-1">{p.desc}</p>

                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full glass text-sky-300/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
