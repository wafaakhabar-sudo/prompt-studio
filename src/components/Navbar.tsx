"use client";

import Link from "next/link";
import { useState } from "react";
import { useTheme } from "./ThemeProvider";

const NAV_LINKS = [
  { href: "/gallery", label: "Gallery" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/studio", label: "Studio" },
];

function SunIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 110 10A5 5 0 0112 7z" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-[#e5e3df] dark:border-[#2a2827] bg-white dark:bg-[#111111]">
      <nav className="max-w-[1280px] mx-auto px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-semibold text-[#1a1a1a] dark:text-[#f0eeec] shrink-0">
          <span className="text-[#5645d4] text-lg leading-none">✦</span>
          <span className="tracking-tight">Prompt Studio</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="h-9 px-3 text-sm text-[#5d5b54] dark:text-[#9a9791] hover:text-[#1a1a1a] dark:hover:text-[#f0eeec] hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a] rounded-[8px] transition-colors inline-flex items-center"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="h-9 w-9 flex items-center justify-center rounded-[8px] text-[#787671] dark:text-[#7a7773] hover:text-[#1a1a1a] dark:hover:text-[#f0eeec] hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a] transition-colors"
          >
            {theme === "dark" ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
          </button>

          <Link
            href="/sign-in"
            className="text-sm text-[#5d5b54] dark:text-[#9a9791] hover:text-[#1a1a1a] dark:hover:text-[#f0eeec] transition-colors px-1"
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="h-[38px] px-[18px] text-sm font-medium bg-[#5645d4] text-white rounded-[8px] hover:bg-[#4534b3] transition-colors inline-flex items-center"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile right side */}
        <div className="flex md:hidden items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="p-2 text-[#787671] dark:text-[#7a7773] hover:text-[#1a1a1a] dark:hover:text-[#f0eeec] rounded-[8px] hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a] transition-colors"
          >
            {theme === "dark" ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
          </button>

          {/* Hamburger */}
          <button
            className="p-2 text-[#787671] dark:text-[#7a7773] hover:text-[#1a1a1a] dark:hover:text-[#f0eeec] rounded-[8px] hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a] transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[#e5e3df] dark:border-[#2a2827] bg-white dark:bg-[#111111] px-5 py-4 space-y-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block px-3 py-2 text-sm text-[#37352f] dark:text-[#e0dedb] hover:text-[#1a1a1a] dark:hover:text-[#f0eeec] hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a] rounded-[8px] transition-colors"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <div className="pt-3 mt-3 border-t border-[#e5e3df] dark:border-[#2a2827] flex flex-col gap-2">
            <Link
              href="/sign-in"
              className="block px-3 py-2 text-sm text-[#5d5b54] dark:text-[#9a9791] hover:text-[#1a1a1a] dark:hover:text-[#f0eeec] rounded-[8px] transition-colors"
              onClick={() => setOpen(false)}
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="block px-3 py-2 text-sm font-medium text-[#5645d4] hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a] rounded-[8px] transition-colors"
              onClick={() => setOpen(false)}
            >
              Get Started →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
