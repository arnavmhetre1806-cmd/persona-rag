'use client';

import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Plus, MessageSquare, Trash2, Settings } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PersonaAvatar } from '@/components/ui/persona-avatar';
import { Conversation, Persona } from '@/types';
import { PERSONAS } from '@/constants/personas';

interface MobileDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  persona: Persona;
  conversations: Conversation[];
  activeConversationId: string | null;
  onNewChat: () => void;
  onSelectConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
  onSettingsClick: () => void;
}

export function MobileDrawer({
  open,
  onOpenChange,
  persona,
  conversations,
  activeConversationId,
  onNewChat,
  onSelectConversation,
  onDeleteConversation,
  onSettingsClick,
}: MobileDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-[300px] border-white/[0.06] bg-[#09090B] p-0">
        <SheetHeader className="flex h-16 items-center border-b border-white/[0.06] px-4">
          <SheetTitle>
            <Link href="/" onClick={() => onOpenChange(false)}>
              <Logo />
            </Link>
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-1 flex-col overflow-hidden">
          {/* New Chat */}
          <div className="p-3">
            <Button
              onClick={() => {
                onNewChat();
                onOpenChange(false);
              }}
              variant="outline"
              className="w-full justify-start gap-2 border-white/[0.08] bg-transparent text-zinc-400 hover:bg-white/[0.04] hover:text-white"
            >
              <Plus size={16} />
              <span>New Chat</span>
            </Button>
          </div>

          <Separator className="bg-white/[0.06]" />

          {/* Persona Switcher */}
          <div className="px-3 pt-3">
            <p className="mb-2 px-2 text-[11px] font-medium uppercase tracking-wider text-zinc-600">
              Personas
            </p>
            <div className="flex flex-col gap-1">
              {PERSONAS.map((p) => (
                <Link
                  key={p.id}
                  href={`/chat/${p.slug}`}
                  onClick={() => onOpenChange(false)}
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

          <Separator className="my-3 bg-white/[0.06]" />

          {/* Recent Chats */}
          <div className="flex-1 overflow-hidden px-3">
            <p className="mb-2 px-2 text-[11px] font-medium uppercase tracking-wider text-zinc-600">
              Recent
            </p>
            <ScrollArea className="h-full">
              <div className="flex flex-col gap-0.5 pb-4">
                {conversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => {
                      onSelectConversation(conv.id);
                      onOpenChange(false);
                    }}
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
                  </button>
                ))}

                {conversations.length === 0 && (
                  <p className="px-2 py-4 text-center text-[13px] text-zinc-600">
                    No conversations yet
                  </p>
                )}
              </div>
            </ScrollArea>
          </div>

          {/* Footer */}
          <div className="mt-auto border-t border-white/[0.06] p-3">
            <Button
              variant="ghost"
              onClick={() => {
                onSettingsClick();
                onOpenChange(false);
              }}
              className="w-full justify-start gap-2 text-zinc-500 hover:bg-white/[0.04] hover:text-white"
            >
              <Settings size={16} />
              <span>Settings</span>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
