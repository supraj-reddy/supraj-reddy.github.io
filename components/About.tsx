"use client";
import { motion } from "motion/react";

const timeline = [
  {
    year: "2010",
    title: "The Spark",
    desc: "Got my hands on an old Compaq laptop and fell headfirst into technology — taking apart hardware, installing software, and never looking back.",
  },
  {
    year: "2015",
    title: "Discovering CS",
    desc: "Finished high school and made the decision to pursue Computer Science after realizing that software was the ultimate creative medium.",
  },
  {
    year: "2017",
    title: "First Steps in Industry",
    desc: "Started my BS in CS and landed an internship at the Defence Research and Development Organisation, where I built a transportation management MVP.",
  },
  {
    year: "2021",
    title: "Associate Software Engineer — Betsol",
    desc: "Joined Betsol as an Associate Software Engineer. Worked on production APIs, deployment infrastructure, and earned Young Employee of the Year.",
  },
  {
    year: "2023",
    title: "MS Computer Science — Seattle University",
    desc: "Started my master's degree, won 1st place at the ACM project competition with Extracta AI, and built multiple full-stack and ML projects.",
  },
  {
    year: "2024",
    title: "MS Completed",
    desc: "Graduated with my MS in CS. Ready to build products that impact people at scale and step into technical leadership.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sky-400 text-sm font-mono mb-3">01. about</p>
          <h2 className="text-4xl md:text-5xl font-bold">My Journey</h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-sky-400/30 to-transparent md:-translate-x-px" />

          <div className="flex flex-col gap-12">
            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="flex-none w-4 h-4 md:hidden rounded-full border-2 border-sky-400 bg-[#060d14] mt-1.5 ml-6 z-10" />

                  <div
                    className={`flex-1 ${
                      isLeft
                        ? "md:pr-12 md:text-right"
                        : "md:pl-12 md:text-left"
                    } pl-4 md:pl-0`}
                  >
                    <div className="glass p-5 inline-block w-full md:max-w-sm hover:border-sky-400/30 transition-colors">
                      <span className="text-sky-400 font-mono text-xs">{item.year}</span>
                      <h3 className="text-base font-semibold mt-1 mb-2">{item.title}</h3>
                      <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>

                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-sky-400 bg-[#060d14] z-10 top-5" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
