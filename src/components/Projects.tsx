"use client";

import Image from "next/image";
import { useRef, useState, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import AnimatedSection from "./AnimatedSection";
import { projects } from "@/data/portfolio-data";

const filters = ["All", "React", "Full Stack"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(
    () =>
      activeFilter === "All"
        ? projects
        : projects.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Map vertical scroll progress to horizontal translation
  const cardCount = filteredProjects.length;
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(cardCount - 1) * 85}%`]
  );

  return (
    <section id="projects" className="relative">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] -z-10" />

      {/* Header - always visible */}
      <div className="section-padding pb-4">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center">
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">
              My Work
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mb-8" />

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-3">
              {filters.map((filter) => (
                <motion.button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${activeFilter === filter
                    ? "text-white"
                    : "glass text-muted hover:text-foreground"
                    }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {activeFilter === filter && (
                    <motion.div
                      layoutId="activeProjectFilter"
                      className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </motion.button>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div
        ref={sectionRef}
        style={{ height: `${Math.max(cardCount * 50, 150)}vh` }}
        className="relative"
      >
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <motion.div
            className="flex gap-8 pl-8 md:pl-16 lg:pl-24 pr-8 md:pr-16 lg:pr-24"
            style={{ x }}
          >
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[50vw] lg:w-[40vw] xl:w-[35vw]"
              >
                <motion.div
                  className="glass rounded-2xl overflow-hidden h-full group"
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  {/* Project Image */}
                  <div className="relative h-48 sm:h-56 overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={600}
                      height={600}
                      className="object-cover"
                    />
                    {/* Placeholder visual */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-500">
                          <span className="text-2xl font-bold text-white/60">
                            {project.title.charAt(0)}
                          </span>
                        </div>
                        <span className="text-sm text-white/40">
                          {project.category}
                        </span>
                      </div>
                    </div>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {/* Action buttons on hover */}
                    <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <FiGithub size={18} />
                      </motion.a>
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <FiExternalLink size={18} />
                      </motion.a>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>
                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
