export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col px-4 pt-6">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        Home
      </h1>
      <p className="mt-2 max-w-prose text-slate-600 dark:text-slate-400">
        Welcome to your app shell. The tab bar stays fixed at the bottom while
        this content scrolls.
      </p>
      <div className="mt-8 space-y-3">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
          >
            <p className="font-medium text-slate-800 dark:text-slate-200">
              Placeholder card {i + 1}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Scroll the page — the bottom navigation remains visible.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
