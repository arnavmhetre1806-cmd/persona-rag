import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <h1 className="text-6xl font-bold text-white">404</h1>
      <p className="mt-4 text-lg text-zinc-400">
        This persona doesn&apos;t exist yet.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-[14px] border border-white/[0.08] bg-[#111113] px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/[0.16] hover:bg-[#18181B]"
      >
        Back to Home
      </Link>
    </div>
  );
}
