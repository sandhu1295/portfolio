"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaArrowRight } from "react-icons/fa";

const contactLinks = [
  {
    icon: FaEnvelope,
    label: "Email",
    value: "sumindersandhu333@gmail.com",
    href: "mailto:sumindersandhu333@gmail.com",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: FaPhone,
    label: "Phone",
    value: "+91 62800 35157",
    href: "tel:+916280035157",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "sandhu1295",
    href: "https://github.com/sandhu1295",
    color: "from-gray-400 to-gray-500",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "suminder-singh-sandhu",
    href: "https://linkedin.com/in/suminder-singh-sandhu",
    color: "from-blue-500 to-blue-600",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-cyan-400 tracking-widest uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let's{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto">
            Feel free to reach out if you'd like to collaborate on Web3, Smart
            Contracts, or Ethereum projects.
          </p>
        </motion.div>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative group"
        >
          {/* Glow effect */}
          <div className="absolute -inset-px bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-purple-500/20 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="relative bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-8 lg:p-10">
            {/* Top accent line */}
            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

            {/* Contact Links Grid */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {contactLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="group/link flex items-center gap-4 p-4 bg-white/[0.02] border border-white/[0.06] rounded-xl hover:border-white/[0.12] hover:bg-white/[0.04] transition-all duration-300"
                >
                  <div
                    className={`p-2.5 rounded-lg bg-gradient-to-br ${link.color}`}
                  >
                    <link.icon className="text-sm text-black" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-white/40 mb-0.5">{link.label}</p>
                    <p className="text-sm text-white/70 truncate group-hover/link:text-white transition-colors">
                      {link.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="text-center"
            >
              <a
                href="mailto:sumindersandhu333@gmail.com"
                className="inline-flex items-center gap-3 px-8 py-3.5 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full hover:from-blue-400 hover:to-cyan-400 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 group/cta"
              >
                <span>Send me an email</span>
                <FaArrowRight className="text-xs group-hover/cta:translate-x-1 transition-transform duration-300" />
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}