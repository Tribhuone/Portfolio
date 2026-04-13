"use client";

import { motion } from "framer-motion";
import { FiUser, FiCode, FiBookOpen, FiAward } from "react-icons/fi";
import AnimatedSection from "./AnimatedSection";
import { personalInfo } from "@/data/portfolio-data";

const highlights = [
  {
    icon: FiBookOpen,
    title: "MCA Graduate",
    desc: "Strong academic foundation in computer applications",
  },
  {
    icon: FiCode,
    title: "MERN Stack",
    desc: "Proficient in MongoDB, Express, React, Node.js",
  },
  {
    icon: FiAward,
    title: "Internship Experience",
    desc: "Hands-on industry experience with real projects",
  },
  {
    icon: FiUser,
    title: "Quick Learner",
    desc: "Adaptable with strong problem-solving skills",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            Get To Know Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto" />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Visual Element */}
          <AnimatedSection direction="left">
            <div className="relative">
              {/* Code-style card */}
              <div className="glass rounded-2xl p-6 font-mono text-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-2 text-muted text-xs">about.ts</span>
                </div>
                <div className="space-y-1.5 text-sm">
                  <p>
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-blue-400">developer</span>{" "}
                    <span className="text-muted">=</span>{" "}
                    <span className="text-yellow-400">{"{"}</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-green-400">name</span>
                    <span className="text-muted">:</span>{" "}
                    <span className="text-orange-300">
                      &quot;{personalInfo.name}&quot;
                    </span>
                    <span className="text-muted">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-green-400">role</span>
                    <span className="text-muted">:</span>{" "}
                    <span className="text-blue-400">[</span>
                    <span className="text-orange-300">
                      &quot;MERN Stack Developer&quot;, &quot;React Native Developer&quot;
                    </span>
                    <span className="text-blue-400">]</span>
                    <span className="text-muted">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-green-400">education</span>
                    <span className="text-muted">:</span>{" "}
                    <span className="text-orange-300">
                      &quot;MCA Graduate&quot;
                    </span>
                    <span className="text-muted">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-green-400">skills</span>
                    <span className="text-muted">:</span>{" "}
                    <span className="text-blue-400">[</span>
                    <span className="text-orange-300">
                      &quot;React&quot;, &quot;React Native&quot;, &quot;Node.js&quot;, &quot;MongoDB&quot;
                    </span>
                    <span className="text-blue-400">]</span>
                    <span className="text-muted">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-green-400">passion</span>
                    <span className="text-muted">:</span>{" "}
                    <span className="text-orange-300">
                      &quot;Building great software&quot;
                    </span>
                    <span className="text-muted">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-green-400">hireable</span>
                    <span className="text-muted">:</span>{" "}
                    <span className="text-purple-400">true</span>
                  </p>
                  <p>
                    <span className="text-yellow-400">{"}"}</span>
                    <span className="text-muted">;</span>
                  </p>
                </div>
              </div>
              {/* Decorative gradient blob */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/5 rounded-full blur-[80px]" />
            </div>
          </AnimatedSection>

          {/* Right: Text Content */}
          <AnimatedSection direction="right">
            <p className="text-muted text-base sm:text-lg leading-relaxed mb-8">
              {personalInfo.about.description}
            </p>
            <div className="space-y-3">
              {personalInfo.about.highlights.map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-muted">{item}</span>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {highlights.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <motion.div
                className="glass rounded-2xl p-6 text-center group cursor-default"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="text-primary" size={22} />
                </div>
                <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
                <p className="text-muted text-xs leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
