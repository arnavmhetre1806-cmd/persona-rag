'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Persona } from '@/types';
import { PersonaAvatar } from '@/components/ui/persona-avatar';

interface PersonaCardProps {
  persona: Persona;
  index: number;
}

export function PersonaCard({ persona, index }: PersonaCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: 0.3 + index * 0.1,
        ease: [0.25, 0.4, 0.25, 1] as const,
      }}
    >
      <Link href={`/chat/${persona.slug}`}>
        <motion.article
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
          className="group relative flex flex-col gap-6 rounded-[20px] border border-white/[0.08] bg-[#111113] p-8 transition-colors duration-200 hover:border-white/[0.16] md:p-10"
        >
          <div className="flex items-start justify-between">
            <PersonaAvatar name={persona.name} size="lg" showOnline />
            <motion.div
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] text-zinc-500 transition-colors group-hover:border-white/[0.16] group-hover:text-white"
              whileHover={{ x: 2 }}
            >
              <ArrowRight size={16} />
            </motion.div>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-semibold text-white">{persona.name}</h3>
            <p className="text-sm font-medium text-zinc-500">{persona.role}</p>
          </div>

          <p className="text-[15px] leading-relaxed text-zinc-400">
            {persona.description}
          </p>

          <div className="mt-auto pt-2">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors group-hover:text-white">
              Start chatting
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </motion.article>
      </Link>
    </motion.div>
  );
}
