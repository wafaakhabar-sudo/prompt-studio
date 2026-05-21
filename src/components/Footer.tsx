import Link from "next/link";

const FOOTER_LINKS = {
  Product: [
    { href: "/studio", label: "Studio" },
    { href: "/gallery", label: "Gallery" },
    { href: "/pricing", label: "Pricing" },
    { href: "/how-it-works", label: "How It Works" },
  ],
  Company: [
    { href: "/about", label: "About" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/60 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-5 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 font-semibold text-zinc-50 mb-3">
              <span className="text-indigo-400">✦</span>
              <span>Prompt Studio</span>
            </Link>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-[200px]">
              Turn any image into a perfect AI art prompt — instantly.
            </p>
          </div>

          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-[11px] font-semibold text-zinc-500 uppercase tracking-widest mb-4">
                {section}
              </h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-zinc-800/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} Prompt Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/sign-in" className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">
              Sign In
            </Link>
            <Link href="/sign-up" className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
