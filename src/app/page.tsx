import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-950">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative flex flex-col items-center justify-center px-5 pt-28 pb-36 overflow-hidden text-center">
        {/* radial glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(99,102,241,0.18),transparent)]" />
        {/* dot grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: "radial-gradient(#818cf8 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-4 py-1.5 text-xs text-zinc-400 mb-10 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
            Powered by Cloudflare AI · LLaVA 1.5
          </div>

          <h1 className="font-headline text-[clamp(2.8rem,8vw,5.5rem)] font-black tracking-tight text-zinc-50 leading-[0.92] mb-8">
            Turn any image
            <br />
            <em className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300">
              into the&nbsp;perfect
            </em>
            <br />
            AI&nbsp;art&nbsp;prompt.
          </h1>

          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-12">
            Upload a reference image and get detailed, copy-ready prompts for
            Midjourney, Stable Diffusion, or DALL·E — in under 5 seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/studio"
              className="group h-14 px-8 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-semibold text-base transition-all duration-200 inline-flex items-center gap-2 shadow-xl shadow-indigo-600/25"
            >
              Open Studio
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link
              href="/gallery"
              className="h-14 px-8 border border-zinc-700 hover:border-zinc-600 text-zinc-200 hover:bg-zinc-900 rounded-2xl font-semibold text-base transition-all duration-200 inline-flex items-center"
            >
              See Examples
            </Link>
          </div>

          <div className="mt-14 flex flex-col items-center gap-3">
            <p className="text-[11px] text-zinc-600 uppercase tracking-[0.15em]">Works with</p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-zinc-500 font-medium">
              {["Midjourney", "DALL·E 3", "Stable Diffusion", "Adobe Firefly"].map((t, i, arr) => (
                <span key={t} className="flex items-center gap-6">
                  {t}
                  {i < arr.length - 1 && <span className="text-zinc-800">·</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="px-5 py-24 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl sm:text-5xl font-black text-zinc-50 leading-tight">
              Everything you need
              <br />
              <em className="not-italic text-zinc-500">to prompt like a pro.</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                badge: "01",
                color: "bg-indigo-600",
                title: "Style-aware analysis",
                desc: "Choose from Photorealistic, Anime, Oil Painting, Watercolor, and more. The AI adapts the prompt to match your intended output style.",
              },
              {
                badge: "02",
                color: "bg-violet-600",
                title: "Instant results",
                desc: "LLaVA 1.5 running on Cloudflare's global edge network delivers your prompt in under 5 seconds — no queue, no waiting.",
              },
              {
                badge: "03",
                color: "bg-purple-600",
                title: "Copy-ready prompts",
                desc: "Output covers subject, style, palette, mood, lighting, composition, and quality tags — formatted for any AI art tool, ready to paste.",
              },
            ].map((f) => (
              <div
                key={f.badge}
                className="rounded-2xl bg-zinc-900 border border-zinc-800 p-8 hover:border-zinc-700 transition-colors"
              >
                <div className={`h-10 w-10 rounded-xl ${f.color} flex items-center justify-center mb-6`}>
                  <span className="text-white text-xs font-bold">{f.badge}</span>
                </div>
                <h3 className="text-base font-semibold text-zinc-100 mb-3">{f.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="px-5 py-24 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl sm:text-5xl font-black text-zinc-50 leading-tight">
              Three steps.
              <br />
              <em className="not-italic text-zinc-500">One great prompt.</em>
            </h2>
          </div>

          <div className="relative space-y-8">
            <div className="absolute left-10 top-16 bottom-16 w-px bg-gradient-to-b from-indigo-600/60 via-purple-600/40 to-transparent hidden sm:block" />

            {[
              {
                n: "1",
                title: "Upload your image",
                desc: "Drag and drop or click to select any JPG, PNG, or WebP image up to 5 MB. Your image is never stored.",
              },
              {
                n: "2",
                title: "Select a style",
                desc: "Optionally choose a style preset to guide the analysis. Auto-detect works great too — the AI reads the existing aesthetic.",
              },
              {
                n: "3",
                title: "Copy your prompt",
                desc: "Get a complete prompt covering subject, style, palette, lighting, composition, and quality tags. Ready to paste.",
              },
            ].map((s) => (
              <div key={s.n} className="flex gap-6 items-start">
                <div className="flex-shrink-0 h-20 w-20 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-inner">
                  <span className="font-headline text-3xl font-black text-indigo-400">{s.n}</span>
                </div>
                <div className="pt-5">
                  <h3 className="text-xl font-semibold text-zinc-100 mb-1.5">{s.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="px-5 py-24 border-t border-zinc-900">
        <div className="max-w-3xl mx-auto text-center">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-950/80 via-zinc-900 to-zinc-900 border border-indigo-900/40 px-10 py-20">
            <h2 className="font-headline text-4xl sm:text-5xl font-black text-zinc-50 leading-tight mb-4">
              Start generating
              <br />
              <em className="not-italic text-indigo-400">better prompts today.</em>
            </h2>
            <p className="text-zinc-400 mb-10">
              Free tier includes 5 analyses per day. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/sign-up"
                className="h-13 px-8 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-semibold transition-all duration-200 inline-flex items-center shadow-xl shadow-indigo-600/25"
              >
                Create free account
              </Link>
              <Link
                href="/pricing"
                className="h-13 px-8 border border-zinc-700 hover:border-zinc-600 text-zinc-300 hover:text-zinc-100 rounded-2xl font-semibold transition-all duration-200 inline-flex items-center"
              >
                View pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
