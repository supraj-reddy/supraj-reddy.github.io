"use client";
import { motion } from "motion/react";

const items = [
  {
    icon: "🏛️",
    title: "Government Innovation Award",
    desc: "Built an award-winning technical solution for a government organization during my early career, recognized for engineering quality and impact.",
  },
  {
    icon: "⭐",
    title: "Young Employee of the Year — Betsol",
    desc: "Recognized as the top young employee at Betsol for outstanding contributions to API development and deployment infrastructure.",
  },
  {
    icon: "🏆",
    title: "1st Place — Seattle University ACM",
    desc: "Won first place in the Seattle University ACM project competition with Extracta AI, an AI-powered data cataloging platform built on AWS.",
  },
  {
    icon: "🚀",
    title: "INRIX × AWS Hackathon",
    desc: "Participated in the INRIX and AWS hackathon, collaborating to build a mobility data solution under a time-pressured competition environment.",
  },
];

export default function Accomplishments() {
  return (
    <section id="accomplishments" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sky-400 text-sm font-mono mb-3">03. recognition</p>
          <h2 className="text-4xl md:text-5xl font-bold">Accomplishments</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass hover:border-purple-400/30 transition-all duration-300 p-6 flex gap-5 group"
            >
              <span className="text-3xl flex-none">{item.icon}</span>
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-sm leading-snug group-hover:text-sky-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-white/55 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
