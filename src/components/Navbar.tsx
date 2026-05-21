"use client";

import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/gallery", label: "Gallery" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/pricing", label: "Pricing" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e5e3df] bg-white">
      <nav className="max-w-[1280px] mx-auto px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-semibold text-[#1a1a1a] shrink-0">
          <span className="text-[#5645d4] text-lg leading-none">✦</span>
          <span className="tracking-tight">Prompt Studio</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="h-9 px-3 text-sm text-[#5d5b54] hover:text-[#1a1a1a] hover:bg-[#f6f5f4] rounded-[8px] transition-colors inline-flex items-center"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/sign-in"
            className="text-sm text-[#5d5b54] hover:text-[#1a1a1a] transition-colors px-1"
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

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-[#787671] hover:text-[#1a1a1a] rounded-[8px] hover:bg-[#f6f5f4] transition-colors"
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
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[#e5e3df] bg-white px-5 py-4 space-y-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block px-3 py-2 text-sm text-[#37352f] hover:text-[#1a1a1a] hover:bg-[#f6f5f4] rounded-[8px] transition-colors"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <div className="pt-3 mt-3 border-t border-[#e5e3df] flex flex-col gap-2">
            <Link
              href="/sign-in"
              className="block px-3 py-2 text-sm text-[#5d5b54] hover:text-[#1a1a1a] rounded-[8px] transition-colors"
              onClick={() => setOpen(false)}
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="block px-3 py-2 text-sm font-medium text-[#5645d4] hover:bg-[#f6f5f4] rounded-[8px] transition-colors"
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
