import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-[#111111]">
      <Navbar />

      {/* ── Hero (navy band) ── */}
      <section className="relative bg-[#0a1530] flex flex-col items-center justify-center px-5 pt-28 pb-36 overflow-hidden text-center">
        {/* Decorative dot grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(#5645d4 1.5px, transparent 1.5px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Soft purple glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(86,69,212,0.25),transparent)]" />

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs text-white/60 mb-10 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5645d4] animate-pulse" />
            Powered by Cloudflare AI · LLaVA 1.5
          </div>

          <h1 className="text-[clamp(2.5rem,7vw,5rem)] font-semibold tracking-[-2px] text-white leading-[1.05] mb-7">
            Turn any image
            <br />
            into the&nbsp;perfect
            <br />
            AI&nbsp;art&nbsp;prompt.
          </h1>

          <p className="text-lg text-white/60 max-w-2xl mx-auto leading-relaxed mb-12" style={{ lineHeight: 1.5 }}>
            Upload a reference image and get detailed, copy-ready prompts for
            Midjourney, Stable Diffusion, or DALL·E — in under 5 seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/studio"
              className="h-[44px] px-[18px] bg-[#5645d4] hover:bg-[#4534b3] text-white rounded-[8px] font-medium text-sm transition-colors inline-flex items-center gap-2"
            >
              Open Studio
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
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
              className="h-[44px] px-[18px] border border-white/30 text-white hover:bg-white/10 rounded-[8px] font-medium text-sm transition-colors inline-flex items-center"
            >
              See Examples
            </Link>
          </div>

          <div className="mt-14 flex flex-col items-center gap-3">
            <p className="text-[11px] text-white/30 uppercase tracking-[1px] font-semibold">Works with</p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/40 font-medium">
              {["Midjourney", "DALL·E 3", "Stable Diffusion", "Adobe Firefly"].map((t, i, arr) => (
                <span key={t} className="flex items-center gap-6">
                  {t}
                  {i < arr.length - 1 && <span className="text-white/20">·</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Features (pastel cards) ── */}
      <section className="px-5 py-24 bg-white dark:bg-[#111111] border-t border-[#e5e3df] dark:border-[#2a2827]">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.5px] text-[#1a1a1a] dark:text-[#f0eeec] leading-[1.2]">
              Everything you need
              <br />
              <span className="text-[#787671] dark:text-[#7a7773]">to prompt like a pro.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                badge: "01",
                colorKey: "green",
                badgeColor: "#1a7a2e",
                title: "Style-aware analysis",
                desc: "Choose from Photorealistic, Anime, Oil Painting, Watercolor, and more. The AI adapts the prompt to match your intended output style.",
              },
              {
                badge: "02",
                colorKey: "blue",
                badgeColor: "#005bab",
                title: "Instant results",
                desc: "LLaVA 1.5 running on Cloudflare's global edge network delivers your prompt in under 5 seconds — no queue, no waiting.",
              },
              {
                badge: "03",
                colorKey: "purple",
                badgeColor: "#391c57",
                title: "Copy-ready prompts",
                desc: "Output covers subject, style, palette, mood, lighting, composition, and quality tags — formatted for any AI art tool, ready to paste.",
              },
            ].map((f) => (
              <div
                key={f.badge}
                className="rounded-[12px] p-8"
                data-feature-color={f.colorKey}
              >
                <div
                  className="h-9 w-9 rounded-[8px] flex items-center justify-center mb-6 font-semibold text-xs text-white"
                  data-feature-badge={f.colorKey}
                >
                  {f.badge}
                </div>
                <h3 className="text-[22px] font-semibold text-[#37352f] dark:text-[#e0dedb] mb-3 leading-[1.3]">{f.title}</h3>
                <p className="text-sm text-[#5d5b54] dark:text-[#9a9791] leading-[1.55]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="px-5 py-24 bg-[#f6f5f4] dark:bg-[#1a1a1a] border-t border-[#e5e3df] dark:border-[#2a2827]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.5px] text-[#1a1a1a] dark:text-[#f0eeec] leading-[1.2]">
              Three steps.
              <br />
              <span className="text-[#787671] dark:text-[#7a7773]">One great prompt.</span>
            </h2>
          </div>

          <div className="relative space-y-5">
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
              <div key={s.n} className="rounded-[12px] bg-white dark:bg-[#161616] border border-[#e5e3df] dark:border-[#2a2827] p-8 flex gap-6 items-start">
                <div className="flex-shrink-0 h-12 w-12 rounded-[12px] bg-[#5645d4] flex items-center justify-center">
                  <span className="text-white text-xl font-semibold">{s.n}</span>
                </div>
                <div>
                  <h3 className="text-[22px] font-semibold text-[#1a1a1a] dark:text-[#f0eeec] mb-2 leading-[1.3]">{s.title}</h3>
                  <p className="text-[#5d5b54] dark:text-[#9a9791] leading-[1.55]">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA banner ── */}
      <section className="px-5 py-24 bg-white dark:bg-[#111111] border-t border-[#e5e3df] dark:border-[#2a2827]">
        <div className="max-w-[1280px] mx-auto">
          <div className="rounded-[16px] bg-[#f6f5f4] dark:bg-[#1a1a1a] px-10 py-20 text-center">
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.5px] text-[#1a1a1a] dark:text-[#f0eeec] leading-[1.15] mb-4">
              Start generating
              <br />
              better prompts today.
            </h2>
            <p className="text-[#787671] dark:text-[#7a7773] mb-10 text-[18px]">
              Free tier includes 5 analyses per day. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/sign-up"
                className="h-[44px] px-[18px] bg-[#5645d4] hover:bg-[#4534b3] text-white rounded-[8px] font-medium text-sm transition-colors inline-flex items-center"
              >
                Create free account
              </Link>
              <Link
                href="/pricing"
                className="h-[44px] px-[18px] border border-[#c8c4be] dark:border-[#3a3835] text-[#1a1a1a] dark:text-[#f0eeec] hover:bg-white dark:hover:bg-[#161616] rounded-[8px] font-medium text-sm transition-colors inline-flex items-center"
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
