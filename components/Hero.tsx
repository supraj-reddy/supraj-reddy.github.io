"use client";
import dynamic from "next/dynamic";
import { motion } from "motion/react";
import MagneticButton from "./MagneticButton";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-20 h-20 rounded-full border border-sky-400/30 animate-pulse" />
    </div>
  ),
});

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(125,211,252,0.06)_0%,transparent_70%)]" />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(125,211,252,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center pt-24 pb-16">
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 w-fit text-sm text-sky-300"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-5xl md:text-6xl font-bold leading-tight tracking-tight"
          >
            Sai Supraj
            <br />
            <span className="gradient-text">Reddy</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="text-lg text-white/60 leading-relaxed max-w-md"
          >
            Software Engineer & Technical Leader crafting scalable systems and
            AI-powered products. MS CS — Seattle University.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-3 mt-2"
          >
            <MagneticButton
              onClick={() => scrollTo("projects")}
              className="px-6 py-3 rounded-full bg-sky-400 text-[#060d14] font-semibold text-sm hover:bg-sky-300 transition-colors"
            >
              View Projects
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollTo("contact")}
              className="px-6 py-3 rounded-full glass text-white text-sm font-semibold border border-white/20 hover:border-sky-400/50 transition-colors"
            >
              Get in Touch
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex items-center gap-4 mt-2"
          >
            <a
              href="https://linkedin.com/in/sai-supraj-reddy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-sky-300 transition-colors text-sm"
            >
              LinkedIn ↗
            </a>
            <span className="text-white/20">·</span>
            <a
              href="https://github.com/supraj-reddy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-sky-300 transition-colors text-sm"
            >
              GitHub ↗
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="h-[420px] md:h-[520px] w-full"
        >
          <HeroScene />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-sky-400/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
