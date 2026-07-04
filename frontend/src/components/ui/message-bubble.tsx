'use client';

import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/utils';
import { Message } from '@/types';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.25, 0.4, 0.25, 1] as const }}
      className={cn('flex w-full', isUser ? 'justify-end' : 'justify-start')}
    >
      <div
        className={cn(
          'max-w-[85%] md:max-w-[70%]',
          isUser
            ? 'rounded-[16px] rounded-br-[4px] bg-[#18181B] px-4 py-3'
            : 'px-1 py-1'
        )}
      >
        <div
          className={cn(
            'prose prose-invert max-w-none text-[15px] leading-relaxed',
            isUser ? 'text-white' : 'text-zinc-300',
            '[&_p]:mb-3 [&_p:last-child]:mb-0',
            '[&_code]:rounded [&_code]:bg-white/[0.06] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[13px] [&_code]:text-zinc-300',
            '[&_pre]:rounded-[12px] [&_pre]:bg-[#111113] [&_pre]:p-4',
            '[&_pre_code]:bg-transparent [&_pre_code]:p-0',
            '[&_ul]:my-2 [&_ol]:my-2',
            '[&_li]:text-zinc-300',
            '[&_strong]:text-white [&_strong]:font-semibold',
            '[&_a]:text-white [&_a]:underline [&_a]:underline-offset-2',
            '[&_h1]:text-xl [&_h1]:font-semibold [&_h1]:text-white [&_h1]:mt-4 [&_h1]:mb-2',
            '[&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-white [&_h2]:mt-3 [&_h2]:mb-2',
            '[&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-white [&_h3]:mt-2 [&_h3]:mb-1',
            '[&_blockquote]:border-l-2 [&_blockquote]:border-zinc-600 [&_blockquote]:pl-4 [&_blockquote]:text-zinc-400',
            '[&_hr]:border-white/[0.08]'
          )}
        >
          {isUser ? (
            <p>{message.content}</p>
          ) : (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          )}
        </div>

        <div className={cn('mt-1.5 text-[11px] text-zinc-600', isUser ? 'text-right' : 'text-left')}>
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>
    </motion.div>
  );
}
