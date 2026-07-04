import { cn } from '@/lib/utils';

interface KbdProps {
  children: React.ReactNode;
  className?: string;
}

export function Kbd({ children, className }: KbdProps) {
  return (
    <kbd
      className={cn(
        'inline-flex h-5 items-center justify-center rounded border border-white/[0.08] bg-[#111113] px-1.5 font-mono text-[11px] font-medium text-zinc-500',
        className
      )}
    >
      {children}
    </kbd>
  );
}
