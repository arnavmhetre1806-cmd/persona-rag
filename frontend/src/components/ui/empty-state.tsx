'use client';

import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { Persona } from '@/types';
import { PersonaAvatar } from './persona-avatar';

interface EmptyStateProps {
  persona: Persona;
  onSuggestionClick?: (suggestion: string) => void;
}

const suggestions: Record<string, string[]> = {
  hitesh: [
    'What tech stack should I learn in 2025?',
    'How do you approach building a startup?',
    'Tell me about your journey as a creator',
    "What's your take on AI in education?",
  ],
  piyush: [
    "Explain Docker like I'm five",
    'How do AI agents actually work?',
    'Walk me through deploying an app',
    "What's your debugging process?",
  ],
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.4, 0.25, 1] as const },
  },
};

export function EmptyState({ persona, onSuggestionClick }: EmptyStateProps) {
  const personaSuggestions = suggestions[persona.id] || suggestions.hitesh;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-1 flex-col items-center justify-center px-6 py-16"
    >
      <motion.div variants={itemVariants}>
        <PersonaAvatar name={persona.name} size="xl" showOnline />
      </motion.div>

      <motion.h2
        variants={itemVariants}
        className="mt-6 text-2xl font-semibold text-white"
      >
        Chat with {persona.name}
      </motion.h2>

      <motion.p
        variants={itemVariants}
        className="mt-2 max-w-sm text-center text-[15px] text-zinc-500"
      >
        Start a conversation. Ask anything about tech, coding, career, or life.
      </motion.p>

      <motion.div
        variants={itemVariants}
        className="mt-10 grid w-full max-w-lg gap-3 sm:grid-cols-2"
      >
        {personaSuggestions.map((suggestion) => (
          <motion.button
            key={suggestion}
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSuggestionClick?.(suggestion)}
            className="flex items-start gap-3 rounded-[16px] border border-white/[0.08] bg-[#111113] p-4 text-left text-sm text-zinc-400 transition-colors hover:border-white/[0.16] hover:text-zinc-300"
          >
            <MessageSquare size={16} className="mt-0.5 shrink-0 text-zinc-600" />
            {suggestion}
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
}
