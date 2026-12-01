import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center bg-(--bg) text-(--ink) px-6 text-center">
      <p className="font-mono text-[13px] text-(--accent) mb-2">404</p>
      <h1 className="font-display text-[40px] sm:text-[56px] font-normal mb-3">
        Page not found
      </h1>
      <p className="text-[16px] text-(--ink-2) mb-8 max-w-[44ch]">
        The page you requested could not be found. Browse all shipped work or return home.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          href="/"
          className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] bg-(--accent) hover:bg-(--accent-hover) text-white dark:text-[#0E0F0E] text-[14px] font-medium transition-colors"
        >
          Back home
        </Link>
        <Link
          href="/work"
          className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] border border-(--border) hover:border-(--accent) text-(--ink) text-[14px] font-medium transition-colors"
        >
          View work
        </Link>
      </div>
    </main>
  );
}
