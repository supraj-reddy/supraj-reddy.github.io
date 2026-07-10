"use client";
import { motion } from "motion/react";
import MagneticButton from "./MagneticButton";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6 items-center"
        >
          <p className="text-sky-400 text-sm font-mono">04. contact</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Let&apos;s build something
            <br />
            <span className="gradient-text">together</span>
          </h2>
          <p className="text-white/55 text-lg leading-relaxed max-w-md">
            Open to Software Engineering roles, technical leadership opportunities,
            and interesting projects. Say hello!
          </p>

          <div className="flex flex-wrap gap-4 justify-center mt-4">
            <MagneticButton
              as="a"
              href="mailto:suprajreddym@gmail.com"
              className="px-7 py-3.5 rounded-full bg-sky-400 text-[#060d14] font-semibold hover:bg-sky-300 transition-colors"
            >
              Send an Email
            </MagneticButton>
            <MagneticButton
              as="a"
              href="https://linkedin.com/in/sai-supraj-reddy"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full glass border border-white/20 hover:border-sky-400/50 transition-colors"
            >
              LinkedIn ↗
            </MagneticButton>
          </div>

          <div className="flex items-center gap-6 mt-6 text-white/35 text-sm">
            <a
              href="https://github.com/supraj-reddy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <span>·</span>
            <a
              href="https://linkedin.com/in/sai-supraj-reddy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="max-w-6xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-white/25 text-xs"
      >
        <span>© 2025 Sai Supraj Reddy Madhavapeddi</span>
        <span>Built with Next.js · React Three Fiber · Motion · GSAP</span>
      </motion.footer>
    </section>
  );
}
