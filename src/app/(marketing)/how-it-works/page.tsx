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
    <div className="bg-zinc-950 min-h-screen">
      {/* Header */}
      <section className="relative px-5 pt-24 pb-20 text-center border-b border-zinc-900 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(99,102,241,0.12),transparent)]" />
        <div className="relative max-w-3xl mx-auto">
          <p className="text-xs text-indigo-400 uppercase tracking-widest mb-4">How It Works</p>
          <h1 className="font-headline text-5xl sm:text-6xl font-black text-zinc-50 leading-tight mb-6">
            From image to prompt
            <br />
            <em className="not-italic text-zinc-500">in four steps.</em>
          </h1>
          <p className="text-lg text-zinc-400 leading-relaxed">
            No setup, no learning curve. Just upload, choose a style, and get a
            production-ready AI art prompt.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="px-5 py-24">
        <div className="max-w-3xl mx-auto space-y-5">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-2xl bg-zinc-900 border border-zinc-800 p-8">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <span className="font-headline text-5xl font-black text-indigo-900 leading-none">{s.n}</span>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-zinc-100 mb-3">{s.title}</h2>
                  <p className="text-zinc-400 leading-relaxed mb-4">{s.body}</p>
                  <div className="inline-flex items-center gap-2 rounded-full bg-zinc-800 border border-zinc-700 px-3 py-1 text-xs text-zinc-400">
                    <span className="h-1 w-1 rounded-full bg-indigo-400" />
                    {s.detail}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="px-5 py-16 border-t border-zinc-900">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl bg-zinc-900 border border-zinc-800 p-8">
          <div>
            <h3 className="text-lg font-semibold text-zinc-100 mb-1">Still have questions?</h3>
            <p className="text-sm text-zinc-500">Check the FAQ for answers to common questions about the service.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link href="/faq" className="h-10 px-5 border border-zinc-700 text-zinc-300 hover:bg-zinc-800 rounded-xl text-sm font-semibold transition-colors inline-flex items-center">
              Read FAQ
            </Link>
            <Link href="/studio" className="h-10 px-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold transition-colors inline-flex items-center shadow-md shadow-indigo-600/20">
              Try it Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
