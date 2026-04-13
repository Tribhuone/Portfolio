"use client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar } from "react-icons/fi";
import AnimatedSection from "./AnimatedSection";
import { experience } from "@/data/portfolio-data";

export default function Experience() {

  const router = useRouter();

  return (
    <section id="experience" className="section-padding relative">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Career Journey
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            Work Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto" />
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent md:-translate-x-px" />

          {experience.map((exp, i) => (
            <AnimatedSection
              key={exp.id}
              direction={i % 2 === 0 ? "left" : "right"}
              delay={i * 0.2}
              className="relative mb-12 last:mb-0"
            >
              <div
                className={`flex flex-col md:flex-row items-start gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-5 md:left-1/2 top-6 -translate-x-1/2">
                  <motion.div
                    className="w-4 h-4 rounded-full bg-primary border-4 border-background"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      delay: 0.2,
                    }}
                  />
                </div>

                {/* Content Card */}
                <div
                  className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pr-8" : "md:pl-8"
                    }`}
                >
                  <motion.div
                    className="glass rounded-2xl p-6 group"
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                        <FiBriefcase className="text-primary" size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{exp.role}</h3>
                        <p
                          className="text-primary text-sm font-medium"
                          onClick={() => router.push(exp.href)}
                          onMouseEnter={() => document.body.style.cursor = "pointer"}
                          onMouseLeave={() => document.body.style.cursor = "default"}
                        >
                          {exp.company}
                        </p>
                        <div className="flex items-center gap-1.5 text-muted text-xs mt-1">
                          <FiCalendar size={12} />
                          {exp.duration}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted text-sm leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    {/* Responsibilities */}
                    <div className="space-y-2">
                      {exp.responsibilities.map((resp, j) => (
                        <motion.div
                          key={j}
                          className="flex items-start gap-2"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: j * 0.05 }}
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                          <span className="text-muted text-xs leading-relaxed">
                            {resp}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
