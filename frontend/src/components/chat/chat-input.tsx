'use client';

import { useState, useRef, useCallback, KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  placeholder?: string;
}

export function ChatInput({ onSend, isLoading, placeholder = 'Message...' }: ChatInputProps) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = useCallback(() => {
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;
    onSend(trimmed);
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  }, [value, isLoading, onSend]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  const handleInput = useCallback(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
  }, []);

  return (
    <div className="border-t border-white/[0.06] px-4 py-4 pb-[max(16px,env(safe-area-inset-bottom))] md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto flex max-w-3xl items-end gap-3 rounded-[16px] border border-white/[0.08] bg-[#111113] px-4 py-3 transition-colors focus-within:border-white/[0.16]"
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          placeholder={placeholder}
          rows={1}
          disabled={isLoading}
          className="min-h-[24px] max-h-[200px] flex-1 resize-none bg-transparent text-[15px] text-white placeholder:text-zinc-600 focus:outline-none disabled:opacity-50"
          aria-label="Chat message input"
        />
        <Button
          onClick={handleSubmit}
          disabled={!value.trim() || isLoading}
          size="icon"
          className={cn(
            'h-8 w-8 shrink-0 rounded-[10px] transition-all duration-200',
            value.trim() && !isLoading
              ? 'bg-white text-black hover:bg-zinc-200'
              : 'bg-zinc-800 text-zinc-600'
          )}
          aria-label="Send message"
        >
          <ArrowUp size={16} />
        </Button>
      </motion.div>

      <div className="mx-auto mt-2 flex max-w-3xl justify-center">
        <p className="text-[11px] text-zinc-600">
          <kbd className="rounded border border-white/[0.06] px-1 py-0.5 text-[10px]">Enter</kbd> to send · <kbd className="rounded border border-white/[0.06] px-1 py-0.5 text-[10px]">Shift + Enter</kbd> for new line
        </p>
      </div>
    </div>
  );
}
