"use client";

import Aurora from "../../components/Aurora";
import DotField from "../../components/DotField";
import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#050816] via-black to-[#12052a]" />
<div className="absolute inset-0">
  <Aurora
    colorStops={["#2563eb", "#7c3aed", "#06b6d4"]}
    amplitude={1.2}
    blend={0.6}
    speed={0.4}
  />
</div>

<div className="absolute inset-0 opacity-40">
  <DotField />
</div>
      {/* Blue Glow */}
      <motion.div
        animate={{
          x: [0, 120, -80, 0],
          y: [0, -80, 60, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          repeatType: "mirror",
        }}
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-blue-500/20 blur-[180px]"
      />

      {/* Purple Glow */}
      <motion.div
        animate={{
          x: [0, -120, 60, 0],
          y: [0, 120, -60, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "mirror",
        }}
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-purple-500/20 blur-[180px]"
      />

      {/* Cyan Glow */}
      <motion.div
        animate={{
          y: [0, -100, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full bg-cyan-500/10 blur-[160px]"
      />
    </div>
  );
}