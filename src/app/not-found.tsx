import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#08090b] text-zinc-100 flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full p-8 sm:p-10 rounded-3xl bg-[#12141a]/90 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col items-center text-center gap-5">
        <div className="w-14 h-14 rounded-2xl bg-zinc-950 border border-accent/40 flex items-center justify-center text-accent shadow-[0_0_20px_var(--accent-glow)]">
          <Compass className="w-7 h-7" />
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
            404 — Page Not Found
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Oops! Page not <span className="text-gradient-silver">found</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#8c9aa7] leading-relaxed mt-1">
            The page or case study you&apos;re looking for doesn&apos;t exist or may have been moved.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-accent text-[#08090b] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md hover:scale-[1.02] transition-all mt-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
