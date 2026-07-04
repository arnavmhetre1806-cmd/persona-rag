'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Plus, MessageSquare, Trash2, Settings, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PersonaAvatar } from '@/components/ui/persona-avatar';
import { Conversation, Persona } from '@/types';
import { PERSONAS } from '@/constants/personas';

interface SidebarProps {
  persona: Persona;
  conversations: Conversation[];
  activeConversationId: string | null;
  onNewChat: () => void;
  onSelectConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
  onSettingsClick: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function Sidebar({
  persona,
  conversations,
  activeConversationId,
  onNewChat,
  onSelectConversation,
  onDeleteConversation,
  onSettingsClick,
  collapsed = false,
  onToggleCollapse,
}: SidebarProps) {
  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 280 }}
      transition={{ duration: 0.2, ease: [0.25, 0.4, 0.25, 1] as const }}
      className="flex h-full shrink-0 flex-col border-r border-white/[0.06] bg-[#09090B]"
    >
      {/* Header */}
      <div className={cn('flex h-16 items-center border-b border-white/[0.06] px-4', collapsed ? 'justify-center' : 'justify-between')}>
        <Link href="/">
          <Logo collapsed={collapsed} />
        </Link>
        {!collapsed && onToggleCollapse && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className="h-8 w-8 text-zinc-500 hover:text-white"
            aria-label="Collapse sidebar"
          >
            <ChevronLeft size={16} />
          </Button>
        )}
      </div>

      {/* New Chat */}
      <div className="p-3">
        <Button
          onClick={onNewChat}
          variant="outline"
          className={cn(
            'w-full justify-start gap-2 border-white/[0.08] bg-transparent text-zinc-400 hover:bg-white/[0.04] hover:text-white',
            collapsed && 'justify-center px-0'
          )}
        >
          <Plus size={16} />
          {!collapsed && <span>New Chat</span>}
        </Button>
      </div>

      <Separator className="bg-white/[0.06]" />

      {/* Persona Switcher */}
      {!collapsed && (
        <div className="px-3 pt-3">
          <p className="mb-2 px-2 text-[11px] font-medium uppercase tracking-wider text-zinc-600">
            Personas
          </p>
          <div className="flex flex-col gap-1">
            {PERSONAS.map((p) => (
              <Link
                key={p.id}
                href={`/chat/${p.slug}`}
                className={cn(
                  'flex items-center gap-3 rounded-[10px] px-2 py-2 text-sm transition-colors',
                  p.id === persona.id
                    ? 'bg-white/[0.06] text-white'
                    : 'text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-300'
                )}
              >
                <PersonaAvatar name={p.name} size="sm" />
                <span className="truncate">{p.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {!collapsed && <Separator className="my-3 bg-white/[0.06]" />}

      {/* Recent Chats */}
      {!collapsed && (
        <div className="flex-1 overflow-hidden px-3">
          <p className="mb-2 px-2 text-[11px] font-medium uppercase tracking-wider text-zinc-600">
            Recent
          </p>
          <ScrollArea className="h-full">
            <div className="flex flex-col gap-0.5 pb-4">
              <AnimatePresence mode="popLayout">
                {conversations.map((conv) => (
                  <motion.button
                    key={conv.id}
                    layout
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => onSelectConversation(conv.id)}
                    className={cn(
                      'group flex w-full items-center gap-2 rounded-[10px] px-2 py-2 text-left text-sm transition-colors',
                      conv.id === activeConversationId
                        ? 'bg-white/[0.06] text-white'
                        : 'text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-300'
                    )}
                  >
                    <MessageSquare size={14} className="shrink-0" />
                    <span className="flex-1 truncate">{conv.title}</span>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteConversation(conv.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.stopPropagation();
                          onDeleteConversation(conv.id);
                        }
                      }}
                      className="shrink-0 rounded p-1 opacity-0 transition-opacity hover:bg-white/[0.06] group-hover:opacity-100"
                      aria-label="Delete conversation"
                    >
                      <Trash2 size={12} className="text-zinc-500" />
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>

              {conversations.length === 0 && (
                <p className="px-2 py-4 text-center text-[13px] text-zinc-600">
                  No conversations yet
                </p>
              )}
            </div>
          </ScrollArea>
        </div>
      )}

      {/* Footer */}
      <div className="mt-auto border-t border-white/[0.06] p-3">
        <Button
          variant="ghost"
          onClick={onSettingsClick}
          className={cn(
            'w-full justify-start gap-2 text-zinc-500 hover:bg-white/[0.04] hover:text-white',
            collapsed && 'justify-center px-0'
          )}
        >
          <Settings size={16} />
          {!collapsed && <span>Settings</span>}
        </Button>
      </div>
    </motion.aside>
  );
}
