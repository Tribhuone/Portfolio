"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMail,
  FiUser,
  FiMessageSquare,
  FiSend,
  FiCheck,
} from "react-icons/fi";
import AnimatedSection from "./AnimatedSection";
import { personalInfo, socialLinks } from "@/data/portfolio-data";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="section-padding relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[150px] -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            Let&apos;s Work Together
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mb-6" />
          <p className="text-muted max-w-lg mx-auto">
            Have a project in mind or want to collaborate? I&apos;d love to hear
            from you. Feel free to reach out!
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Contact Info */}
          <AnimatedSection direction="left" className="md:col-span-2 space-y-6">
            {/* Email Card */}
            <motion.a
              href={`mailto:${personalInfo.email}`}
              className="block glass rounded-2xl p-6 group hover:border-primary/30 transition-all"
              whileHover={{ y: -3, scale: 1.02 }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <FiMail className="text-primary" size={20} />
              </div>
              <h4 className="font-semibold mb-1">Email Me</h4>
              <p className="text-muted text-sm">{personalInfo.email}</p>
            </motion.a>

            {/* Social Links */}
            <div className="glass rounded-2xl p-6">
              <h4 className="font-semibold mb-4">Connect With Me</h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="glass rounded-2xl p-6">
              <h4 className="font-semibold mb-4">Quick Info</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Location</span>
                  <span>India</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Availability</span>
                  <span className="text-green-400">Open to work</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Response time</span>
                  <span>Within 24 hours</span>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection direction="right" className="md:col-span-3">
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8">
              <div className="space-y-5">
                {/* Name */}
                <div className="relative">
                  <div
                    className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
                      focused === "name" ? "text-primary" : "text-muted"
                    }`}
                  >
                    <FiUser size={18} />
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    placeholder="Your Name"
                    required
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/5 border border-border focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none text-sm placeholder:text-muted/50 transition-all duration-200"
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <div
                    className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
                      focused === "email" ? "text-primary" : "text-muted"
                    }`}
                  >
                    <FiMail size={18} />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    placeholder="Your Email"
                    required
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/5 border border-border focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none text-sm placeholder:text-muted/50 transition-all duration-200"
                  />
                </div>

                {/* Message */}
                <div className="relative">
                  <div
                    className={`absolute left-4 top-4 transition-colors duration-200 ${
                      focused === "message" ? "text-primary" : "text-muted"
                    }`}
                  >
                    <FiMessageSquare size={18} />
                  </div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    placeholder="Your Message"
                    required
                    rows={5}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/5 border border-border focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none text-sm placeholder:text-muted/50 transition-all duration-200 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-medium text-sm flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/25 transition-shadow duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="submitted"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="flex items-center gap-2"
                      >
                        <FiCheck size={18} />
                        Message Sent!
                      </motion.div>
                    ) : (
                      <motion.div
                        key="send"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="flex items-center gap-2"
                      >
                        <FiSend size={16} />
                        Send Message
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
