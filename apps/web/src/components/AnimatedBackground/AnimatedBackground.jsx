import { motion } from "motion/react";

export function AnimatedBackground({ mousePosition }) {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Gradient Orbs */}
      <motion.div
        className="absolute w-[500px] h-[500px] bg-gradient-to-r from-emerald-300/40 to-green-400/40 rounded-full blur-3xl"
        style={{
          top: "10%",
          left: "5%",
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute w-[600px] h-[600px] bg-gradient-to-r from-teal-300/30 to-cyan-400/30 rounded-full blur-3xl"
        style={{
          top: "40%",
          right: "0%",
        }}
        animate={{
          x: [0, -40, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] bg-gradient-to-r from-lime-300/35 to-emerald-400/35 rounded-full blur-3xl"
        style={{
          bottom: "10%",
          left: "30%",
        }}
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-emerald-400/50 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:100px_100px]" />

      {/* Mouse Follow Gradient */}
      <motion.div
        className="absolute w-[600px] h-[600px] bg-gradient-to-r from-emerald-400/15 to-green-400/15 rounded-full blur-3xl pointer-events-none"
        animate={{
          x: mousePosition.x - 300,
          y: mousePosition.y - 300,
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 200,
        }}
      />
    </div>
  );
}
