'use client';

import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  },
};

export function Hero() {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center px-6 pt-32 pb-16 text-center md:pt-40 md:pb-24"
    >
      <motion.div variants={itemVariants} className="mb-6">
        <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-[#111113] px-4 py-1.5 text-[13px] font-medium text-zinc-400">
          Powered by AI
        </span>
      </motion.div>

      <motion.h1
        variants={itemVariants}
        className="max-w-3xl text-[clamp(36px,5vw,56px)] font-bold leading-[1.1] tracking-tight text-white"
      >
        Chat with AI Personas
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="mt-6 max-w-lg text-lg leading-relaxed text-zinc-400"
      >
        Have natural conversations with AI personalities trained on real creators.
        Choose a persona and start chatting.
      </motion.p>
    </motion.section>
  );
}
