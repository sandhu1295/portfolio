"use client";

import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
   
export default function Hero() {
  return (
    <section
      id="home"
className="relative min-h-[90vh] flex items-center px-6"    >
   
  
        
 <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-green-400 text-lg mb-4">👋 Hello, I'm</p>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
            Suminder Singh
          </h1>

          <TypeAnimation
            sequence={[
              "Smart Contract Engineer",
              2000,
              "Solidity Developer",
              2000,
              "Web3 Developer",
              2000,
              "Smart Contract Auditor",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="block text-3xl md:text-4xl text-gray-300 font-semibold mb-6"
          />

          <p className="text-gray-400 text-lg md:text-xl leading-8 max-w-2xl mb-10">
            I build secure Ethereum Smart Contracts, DeFi protocols, and Web3
            applications using Solidity, Foundry, React, Next.js and
            TypeScript.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
  href="/resume.pdf"
  download="Suminder_Singh_Resume.pdf"
  className="bg-blue-600 hover:bg-blue-500 transition duration-300 px-8 py-4 rounded-xl shadow-lg shadow-blue-500/30"
>
  Download Resume
</a>

            <a
              href="https://github.com/sandhu1295"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-zinc-700 px-8 py-4 rounded-xl hover:bg-zinc-900 transition duration-300"
            >
              GitHub
            </a>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 80 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <Image
            src="/profile.png"
            alt="Suminder Singh"
            width={380}
            height={380}
            className="rounded-full border-4 border-blue-500 shadow-2xl shadow-blue-500/40 object-cover"
          />
        </motion.div>

      </div>
    </section>
  );
}