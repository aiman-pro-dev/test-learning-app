export default function ProfilePage() {
  return (
    <div className="flex flex-1 flex-col px-4 pt-6">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        Profile
      </h1>
      <p className="mt-2 max-w-prose text-slate-600 dark:text-slate-400">
        Account and settings can live here. The manifest in{" "}
        <code className="rounded bg-slate-200/80 px-1.5 py-0.5 text-sm dark:bg-slate-800">
          public/manifest.json
        </code>{" "}
        defines installability and theme colors.
      </p>
    </div>
  );
}
