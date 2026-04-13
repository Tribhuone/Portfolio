"use client";

import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";
import { navLinks, socialLinks, personalInfo } from "@/data/portfolio-data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <a href="#home" className="text-xl font-bold text-gradient">
              {"<TS />"}
            </a>
            <p className="text-muted text-sm mt-3 max-w-xs leading-relaxed">
              MERN Stack Developer passionate about building exceptional digital
              experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-muted text-sm hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-muted hover:text-primary hover:bg-primary/10 transition-all"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-muted text-sm hover:text-primary transition-colors mt-3 block"
            >
              {personalInfo.email}
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted text-xs flex items-center gap-1">
            © {currentYear} {personalInfo.name}. Made with{" "}
            <FiHeart className="text-red-400" size={12} /> and Next.js
          </p>
          <p className="text-muted text-xs">
            Designed & Built by {personalInfo.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
