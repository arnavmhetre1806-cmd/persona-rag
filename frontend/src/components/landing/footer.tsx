import { Logo } from '@/components/ui/logo';

export function Footer() {
  return (
    <footer className="flex flex-col items-center gap-4 border-t border-white/[0.06] px-6 py-12">
      <Logo collapsed />
      <p className="text-[13px] text-zinc-500">
        Built with care. Powered by AI.
      </p>
    </footer>
  );
}
