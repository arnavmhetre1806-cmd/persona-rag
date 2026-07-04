'use client';

import { Menu } from 'lucide-react';
import { Persona } from '@/types';
import { PersonaAvatar } from '@/components/ui/persona-avatar';
import { Button } from '@/components/ui/button';

interface ChatHeaderProps {
  persona: Persona;
  onMenuClick?: () => void;
  showMenuButton?: boolean;
}

export function ChatHeader({ persona, onMenuClick, showMenuButton = false }: ChatHeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-white/[0.06] px-4 md:px-6">
      {showMenuButton && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="shrink-0 text-zinc-400 hover:text-white lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </Button>
      )}

      <div className="flex items-center gap-3">
        <PersonaAvatar name={persona.name} size="sm" showOnline />
        <div className="flex flex-col">
          <span className="text-sm font-medium text-white">{persona.name}</span>
          <span className="text-[12px] text-emerald-500">Online</span>
        </div>
      </div>
    </header>
  );
}
