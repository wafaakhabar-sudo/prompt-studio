export const metadata = {
  title: "About — Prompt Studio",
};

export default function AboutPage() {
  return (
    <div className="bg-zinc-950 min-h-screen">
      {/* Hero */}
      <section className="relative px-5 pt-24 pb-20 text-center border-b border-zinc-900 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(99,102,241,0.12),transparent)]" />
        <div className="relative max-w-3xl mx-auto">
          <p className="text-xs text-indigo-400 uppercase tracking-widest mb-4">About</p>
          <h1 className="font-headline text-5xl sm:text-6xl font-black text-zinc-50 leading-tight mb-6">
            Built for artists,
            <br />
            <em className="not-italic text-zinc-500">by people who get it.</em>
          </h1>
          <p className="text-lg text-zinc-400 leading-relaxed">
            Prompt Studio exists because crafting the perfect AI art prompt is genuinely hard —
            and your time is better spent creating than wrestling with words.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="px-5 py-20 border-b border-zinc-900">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-black text-zinc-50 mb-6">Our mission</h2>
          <div className="space-y-4 text-zinc-400 leading-relaxed">
            <p>
              AI art tools are extraordinarily powerful, but the gap between a vague idea and
              a great generation prompt is where most people get stuck. We built Prompt Studio
              to close that gap — you bring the visual reference, we translate it into the
              language these models understand.
            </p>
            <p>
              We believe the best prompts come from analyzing real images, not from memorizing
              keywords. Whether you're a concept artist, a graphic designer, or just starting
              out with AI-generated imagery, Prompt Studio gives you a professional starting
              point in seconds.
            </p>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="px-5 py-20 border-b border-zinc-900">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-black text-zinc-50 mb-10">How it's built</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                name: "Cloudflare AI",
                desc: "Image analysis runs on Cloudflare's global edge network, giving sub-5-second results without a centralized inference server.",
              },
              {
                name: "LLaVA 1.5",
                desc: "The Large Language and Vision Assistant model excels at understanding visual content and translating it into rich natural language.",
              },
              {
                name: "Next.js 16",
                desc: "The frontend is a fast, server-rendered Next.js application using the App Router, Tailwind CSS v4, and React 19.",
              },
            ].map((t) => (
              <div key={t.name} className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
                <div className="h-1.5 w-8 rounded-full bg-indigo-600 mb-5" />
                <h3 className="text-sm font-semibold text-zinc-100 mb-2">{t.name}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-headline text-3xl font-black text-zinc-50 mb-4">
            Ready to try it?
          </h2>
          <p className="text-zinc-500 mb-8">No account required to start. Upload an image and see for yourself.</p>
          <a
            href="/studio"
            className="h-12 px-8 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-semibold transition-colors inline-flex items-center shadow-lg shadow-indigo-600/20"
          >
            Open Studio
          </a>
        </div>
      </section>
    </div>
  );
}
