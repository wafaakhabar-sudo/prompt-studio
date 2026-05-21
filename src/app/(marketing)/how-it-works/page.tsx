import Link from "next/link";

export const metadata = {
  title: "How It Works — Prompt Studio",
};

const STEPS = [
  {
    n: "01",
    title: "Upload your reference image",
    body: "Drag and drop any JPG, PNG, or WebP image (up to 5 MB) into the Studio drop zone, or click to open a file picker. Your image is sent directly to the analysis endpoint and is never stored on our servers.",
    detail: "Accepted formats: JPG · PNG · WebP — max 5 MB",
  },
  {
    n: "02",
    title: "Choose a style preset (optional)",
    body: "Select a style preset to steer the analysis toward your intended output. Choose from Photorealistic, Anime/Manga, Oil Painting, Watercolor, Digital Art, Concept Art, 3D Render, or Pencil Sketch. Leave it on Auto Detect and the AI infers the style directly from the image.",
    detail: "9 style presets available, or let the AI auto-detect",
  },
  {
    n: "03",
    title: "Get your prompt in seconds",
    body: "The LLaVA 1.5 vision-language model analyzes your image and produces a complete prompt covering: subject description, art style, color palette, mood and atmosphere, lighting conditions, composition type, level of detail, and relevant quality tags.",
    detail: "Typical response time: 2–5 seconds",
  },
  {
    n: "04",
    title: "Copy and paste into any AI tool",
    body: "Click the Copy button to send the prompt to your clipboard. Paste it directly into Midjourney, Stable Diffusion, DALL·E 3, Adobe Firefly, or any other AI image generator. The output is pre-formatted and ready to use.",
    detail: "Optimized for Midjourney · Stable Diffusion · DALL·E 3 · Firefly",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-white dark:bg-[#111111] min-h-screen">
      {/* Header */}
      <section className="px-5 pt-20 pb-16 text-center border-b border-[#e5e3df] dark:border-[#2a2827]">
        <div className="max-w-3xl mx-auto">
          <p className="text-[11px] font-semibold text-[#5645d4] uppercase tracking-[1px] mb-4">How It Works</p>
          <h1 className="text-5xl sm:text-[56px] font-semibold tracking-[-1px] text-[#1a1a1a] dark:text-[#f0eeec] leading-[1.1] mb-6">
            From image to prompt
            <br />
            <span className="text-[#787671] dark:text-[#7a7773]">in four steps.</span>
          </h1>
          <p className="text-[18px] text-[#5d5b54] dark:text-[#9a9791] leading-[1.5]">
            No setup, no learning curve. Just upload, choose a style, and get a
            production-ready AI art prompt.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="px-5 py-20">
        <div className="max-w-3xl mx-auto space-y-5">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-[12px] bg-white dark:bg-[#161616] border border-[#e5e3df] dark:border-[#2a2827] p-8">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <span className="text-5xl font-semibold text-[#e5e3df] dark:text-[#2a2827] leading-none">{s.n}</span>
                </div>
                <div>
                  <h2 className="text-[22px] font-semibold text-[#1a1a1a] dark:text-[#f0eeec] mb-3 leading-[1.3]">{s.title}</h2>
                  <p className="text-[#5d5b54] dark:text-[#9a9791] leading-[1.55] mb-4">{s.body}</p>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#f6f5f4] dark:bg-[#1e1c1a] border border-[#e5e3df] dark:border-[#2a2827] px-3 py-1 text-xs text-[#787671] dark:text-[#7a7773]">
                    <span className="h-1 w-1 rounded-full bg-[#5645d4]" />
                    {s.detail}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="px-5 py-16 border-t border-[#e5e3df] dark:border-[#2a2827] bg-[#f6f5f4] dark:bg-[#1a1a1a]">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 rounded-[12px] bg-white dark:bg-[#161616] border border-[#e5e3df] dark:border-[#2a2827] p-8">
          <div>
            <h3 className="text-[18px] font-semibold text-[#1a1a1a] dark:text-[#f0eeec] mb-1 leading-[1.4]">Still have questions?</h3>
            <p className="text-sm text-[#787671] dark:text-[#7a7773]">Check the FAQ for answers to common questions about the service.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link href="/faq" className="h-[44px] px-[18px] border border-[#c8c4be] dark:border-[#3a3835] text-[#1a1a1a] dark:text-[#f0eeec] hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a] rounded-[8px] text-sm font-medium transition-colors inline-flex items-center">
              Read FAQ
            </Link>
            <Link href="/studio" className="h-[44px] px-[18px] bg-[#5645d4] hover:bg-[#4534b3] text-white rounded-[8px] text-sm font-medium transition-colors inline-flex items-center">
              Try it Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
