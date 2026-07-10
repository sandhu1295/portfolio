"use client";

import { motion } from "framer-motion";
import { FaEthereum, FaShieldAlt, FaCode } from "react-icons/fa";

const highlights = [
  {
    icon: FaEthereum,
    label: "Smart Contracts",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: FaShieldAlt,
    label: "Security Auditing",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: FaCode,
    label: "Full-Stack Web3",
    color: "from-cyan-500 to-blue-500",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sm font-medium text-cyan-400 tracking-widest uppercase mb-3">
            About Me
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Building the{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Decentralized Future
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Main Content - Glass Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 relative group"
          >
            <div className="absolute -inset-px bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-purple-500/20 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-8 lg:p-10">
              {/* Gradient accent line */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
              
              <p className="text-white/70 leading-relaxed text-base lg:text-lg mb-6">
                I'm a passionate <span className="text-white font-medium">Smart Contract Engineer</span> focused on Ethereum, Solidity and decentralized applications.
              </p>
              <p className="text-white/60 leading-relaxed text-base lg:text-lg">
                Currently building secure Web3 applications using{" "}
                <span className="text-cyan-400/80">Foundry</span>,{" "}
                <span className="text-blue-400/80">React</span>,{" "}
                <span className="text-purple-400/80">Next.js</span> and{" "}
                <span className="text-cyan-400/80">TypeScript</span> while learning Smart Contract Security and Auditing.
              </p>
            </div>
          </motion.div>

          {/* Highlights - Stacked Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="group relative"
              >
                <div className="absolute -inset-px bg-gradient-to-r from-white/[0.08] to-white/[0.02] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-xl p-5 flex items-center gap-4 hover:border-white/[0.12] transition-colors duration-300">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${item.color} bg-opacity-10`}>
                    <item.icon className="text-lg text-white" />
                  </div>
                  <span className="text-white/80 font-medium">{item.label}</span>
                </div>
              </motion.div>
            ))}

            {/* Tech Stack Mini Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap gap-2 pt-4"
            >
              {["Solidity", "Foundry", "React", "Next.js", "TypeScript"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-xs font-medium text-white/50 bg-white/[0.04] border border-white/[0.06] rounded-full hover:text-white/80 hover:border-white/[0.12] transition-colors duration-300"
                  >
                    {tech}
                  </span>
                )
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}