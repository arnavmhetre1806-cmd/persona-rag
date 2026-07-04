'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface LogoProps {
  collapsed?: boolean;
  className?: string;
}

export function Logo({ collapsed = false, className }: LogoProps) {
  return (
    <motion.div
      className={cn('flex items-center gap-3', className)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-white">
        <span className="text-sm font-bold text-[#09090B]">P</span>
      </div>
      {!collapsed && (
        <motion.span
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-lg font-semibold tracking-tight text-white"
        >
          Persona
        </motion.span>
      )}
    </motion.div>
  );
}
