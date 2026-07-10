"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "🎲 Dice Game",
    description:
      "A decentralized on-chain Dice Game built using Solidity, Foundry and Scaffold-ETH 2.",
    tech: ["Solidity", "Foundry", "React", "Next.js", "Scaffold-ETH 2"],
    github: "https://github.com/sandhu1295/challenge-dice-game",
    live: "https://n-seven-alpha-32.vercel.app",
  },
  {
    title: "💰 Crowdfunding",
    description:
      "A decentralized crowdfunding DApp where users can contribute ETH and securely withdraw funds.",
    tech: ["Solidity", "Foundry", "Ethereum","React", "Next.js" , "Scaffold-ETH 2"],
    github: "https://github.com/sandhu1295/crowdfunding",
    live: "https://crowdfunding-indol-eight.vercel.app",
  },
  {
    title: "🪙 Token Vendor",
    description:
      "ERC20 Token Vendor allowing users to buy and sell tokens using Ethereum smart contracts.",
    tech: ["ERC20", "Solidity", "Foundry", "React", "Next.js",],
    github: "https://github.com/sandhu1295/token-vendor",
    live: "https://token-vender-psi.vercel.app",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 bg-black">
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="rounded-3xl bg-zinc-900 border border-zinc-800 p-8 hover:border-blue-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300"
            >

              <div className="w-16 h-16 rounded-2xl bg-blue-600/20 flex items-center justify-center text-3xl mb-6">
                {project.title.split(" ")[0]}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {project.title.replace(/^.\s/, "")}
              </h3>

              <p className="text-gray-400 leading-7 mb-8">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">

                {project.tech.map((tech) => (

                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm"
                  >
                    {tech}
                  </span>

                ))}

              </div>

              <div className="flex gap-4">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 py-3 rounded-xl transition"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 py-3 rounded-xl transition"
                >
                  <FaExternalLinkAlt />
                  Live
                </a>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}