import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f6f5f4] dark:bg-[#1a1a1a] flex flex-col">
      {/* Minimal top bar */}
      <header className="px-8 py-5 bg-white dark:bg-[#111111] border-b border-[#e5e3df] dark:border-[#2a2827]">
        <Link href="/" className="inline-flex items-center gap-2 font-semibold text-[#1a1a1a] dark:text-[#f0eeec]">
          <span className="text-[#5645d4]">✦</span>
          <span>Prompt Studio</span>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-5 py-16">
        <div className="w-full max-w-sm">{children}</div>
      </main>

      <footer className="px-5 py-5 text-center bg-white dark:bg-[#111111] border-t border-[#e5e3df] dark:border-[#2a2827]">
        <p className="text-xs text-[#a4a097] dark:text-[#5d5a57]">
          © {new Date().getFullYear()} Prompt Studio ·{" "}
          <Link href="/privacy" className="hover:text-[#787671] dark:hover:text-[#9a9791] transition-colors">Privacy</Link>
          {" · "}
          <Link href="/terms" className="hover:text-[#787671] dark:hover:text-[#9a9791] transition-colors">Terms</Link>
        </p>
      </footer>
    </div>
  );
}
