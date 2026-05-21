import Link from "next/link";

const APP_NAV = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/studio", label: "Studio" },
  { href: "/history", label: "History" },
];

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      {/* App shell top bar */}
      <header className="border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Link href="/" className="flex items-center gap-2 font-semibold text-zinc-50 text-sm mr-4 shrink-0">
              <span className="text-indigo-400">✦</span>
              <span className="hidden sm:block">Prompt Studio</span>
            </Link>
            <nav className="flex items-center gap-0.5">
              {APP_NAV.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="h-8 px-3 text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-lg transition-colors inline-flex items-center"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {/* Avatar placeholder */}
            <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-[11px] font-bold text-white select-none">
              U
            </div>
            <Link
              href="/sign-in"
              className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              Sign out
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>
    </div>
  );
}
