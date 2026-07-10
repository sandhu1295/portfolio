"use client";

import { motion } from "framer-motion";
import { SiEthereum, SiSolidity, SiReact, SiNextdotjs, SiTailwindcss, SiTypescript,  } from "react-icons/si";

const skills = [
  {
    name: "Ethereum",
    icon: SiEthereum,
    color: "from-blue-500 to-cyan-500",
    bgGlow: "group-hover:shadow-blue-500/20",
    description: "DeFi & Smart Contracts",
  },
  {
    name: "Solidity",
    icon: SiSolidity,
    color: "from-gray-400 to-gray-500",
    bgGlow: "group-hover:shadow-gray-400/20",
    description: "Contract Development",
  },
  {
    name: "React",
    icon: SiReact,
    color: "from-cyan-400 to-blue-500",
    bgGlow: "group-hover:shadow-cyan-400/20",
    description: "Frontend Interfaces",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "from-white to-gray-300",
    bgGlow: "group-hover:shadow-white/10",
    description: "Full-Stack Apps",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "from-cyan-400 to-teal-500",
    bgGlow: "group-hover:shadow-cyan-400/20",
    description: "Styling & UI",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "from-blue-500 to-blue-600",
    bgGlow: "group-hover:shadow-blue-500/20",
    description: "Type Safety",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-cyan-400 tracking-widest uppercase mb-3">
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Tech{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Stack
            </span>
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-5">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group relative ${skill.bgGlow} hover:shadow-lg transition-shadow duration-500`}
            >
              {/* Hover glow border */}
              <div className="absolute -inset-px bg-gradient-to-r from-white/[0.1] to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-6 lg:p-8 hover:border-white/[0.12] transition-all duration-500 h-full">
                {/* Icon */}
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${skill.color} mb-5`}>
                  <skill.icon className="text-xl text-black" />
                </div>

                {/* Name */}
                <h3 className="text-white font-semibold text-lg mb-1">
                  {skill.name}
                </h3>

                {/* Description */}
                <p className="text-white/40 text-sm">
                  {skill.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}