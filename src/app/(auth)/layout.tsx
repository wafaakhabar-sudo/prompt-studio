import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      {/* Minimal top bar */}
      <header className="px-5 py-5">
        <Link href="/" className="inline-flex items-center gap-2 font-semibold text-zinc-50">
          <span className="text-indigo-400">✦</span>
          <span>Prompt Studio</span>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-5 py-16">
        <div className="w-full max-w-sm">{children}</div>
      </main>

      <footer className="px-5 py-5 text-center">
        <p className="text-xs text-zinc-600">
          © {new Date().getFullYear()} Prompt Studio ·{" "}
          <Link href="/privacy" className="hover:text-zinc-400 transition-colors">Privacy</Link>
          {" · "}
          <Link href="/terms" className="hover:text-zinc-400 transition-colors">Terms</Link>
        </p>
      </footer>
    </div>
  );
}
