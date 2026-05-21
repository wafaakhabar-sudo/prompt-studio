export const metadata = {
  title: "About — Prompt Studio",
};

export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-[#111111] min-h-screen">
      {/* Hero */}
      <section className="px-5 pt-20 pb-16 text-center border-b border-[#e5e3df] dark:border-[#2a2827]">
        <div className="max-w-3xl mx-auto">
          <p className="text-[11px] font-semibold text-[#5645d4] uppercase tracking-[1px] mb-4">About</p>
          <h1 className="text-5xl sm:text-[56px] font-semibold tracking-[-1px] text-[#1a1a1a] dark:text-[#f0eeec] leading-[1.1] mb-6">
            Built for artists,
            <br />
            <span className="text-[#787671] dark:text-[#7a7773]">by people who get it.</span>
          </h1>
          <p className="text-[18px] text-[#5d5b54] dark:text-[#9a9791] leading-[1.5]">
            Prompt Studio exists because crafting the perfect AI art prompt is genuinely hard —
            and your time is better spent creating than wrestling with words.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="px-5 py-20 border-b border-[#e5e3df] dark:border-[#2a2827]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-[36px] font-semibold tracking-[-0.5px] text-[#1a1a1a] dark:text-[#f0eeec] mb-6 leading-[1.2]">Our mission</h2>
          <div className="space-y-4 text-[#5d5b54] dark:text-[#9a9791] leading-[1.55] text-[16px]">
            <p>
              AI art tools are extraordinarily powerful, but the gap between a vague idea and
              a great generation prompt is where most people get stuck. We built Prompt Studio
              to close that gap — you bring the visual reference, we translate it into the
              language these models understand.
            </p>
            <p>
              We believe the best prompts come from analyzing real images, not from memorizing
              keywords. Whether you&apos;re a concept artist, a graphic designer, or just starting
              out with AI-generated imagery, Prompt Studio gives you a professional starting
              point in seconds.
            </p>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="px-5 py-20 bg-[#f6f5f4] dark:bg-[#1a1a1a] border-b border-[#e5e3df] dark:border-[#2a2827]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-[36px] font-semibold tracking-[-0.5px] text-[#1a1a1a] dark:text-[#f0eeec] mb-10 leading-[1.2]">How it&apos;s built</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                name: "Cloudflare AI",
                colorKey: "green",
                desc: "Image analysis runs on Cloudflare's global edge network, giving sub-5-second results without a centralized inference server.",
              },
              {
                name: "LLaVA 1.5",
                colorKey: "blue",
                desc: "The Large Language and Vision Assistant model excels at understanding visual content and translating it into rich natural language.",
              },
              {
                name: "Next.js 16",
                colorKey: "purple",
                desc: "The frontend is a fast, server-rendered Next.js application using the App Router, Tailwind CSS v4, and React 19.",
              },
            ].map((t) => (
              <div key={t.name} className="rounded-[12px] p-6" data-feature-color={t.colorKey}>
                <div className="h-1.5 w-8 rounded-full bg-[#5645d4] mb-5" />
                <h3 className="text-[18px] font-semibold text-[#37352f] dark:text-[#e0dedb] mb-2 leading-[1.4]">{t.name}</h3>
                <p className="text-sm text-[#5d5b54] dark:text-[#9a9791] leading-[1.55]">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-[36px] font-semibold tracking-[-0.5px] text-[#1a1a1a] dark:text-[#f0eeec] mb-4 leading-[1.2]">
            Ready to try it?
          </h2>
          <p className="text-[#787671] dark:text-[#7a7773] mb-8 text-[16px]">No account required to start. Upload an image and see for yourself.</p>
          <a
            href="/studio"
            className="h-[44px] px-[18px] bg-[#5645d4] hover:bg-[#4534b3] text-white rounded-[8px] font-medium text-sm transition-colors inline-flex items-center"
          >
            Open Studio
          </a>
        </div>
      </section>
    </div>
  );
}
