import Link from "next/link";

const APP_NAV = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/studio", label: "Studio" },
  { href: "/history", label: "History" },
];

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f6f5f4] dark:bg-[#1a1a1a] flex flex-col">
      {/* App shell top bar */}
      <header className="border-b border-[#e5e3df] dark:border-[#2a2827] bg-white dark:bg-[#111111] sticky top-0 z-40">
        <div className="max-w-[1280px] mx-auto px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Link href="/" className="flex items-center gap-2 font-semibold text-[#1a1a1a] dark:text-[#f0eeec] text-sm mr-4 shrink-0">
              <span className="text-[#5645d4]">✦</span>
              <span className="hidden sm:block">Prompt Studio</span>
            </Link>
            <nav className="flex items-center gap-0.5">
              {APP_NAV.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="h-8 px-3 text-sm text-[#5d5b54] dark:text-[#9a9791] hover:text-[#1a1a1a] dark:hover:text-[#f0eeec] hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a] rounded-[6px] transition-colors inline-flex items-center"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {/* Avatar placeholder */}
            <div className="h-8 w-8 rounded-full bg-[#5645d4] flex items-center justify-center text-[11px] font-semibold text-white select-none">
              U
            </div>
            <Link
              href="/sign-in"
              className="text-xs text-[#787671] dark:text-[#7a7773] hover:text-[#37352f] dark:hover:text-[#e0dedb] transition-colors"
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
