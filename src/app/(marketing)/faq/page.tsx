import Link from "next/link";

export const metadata = {
  title: "FAQ — Prompt Studio",
};

const FAQS = [
  {
    q: "What is Prompt Studio?",
    a: "Prompt Studio is an AI-powered tool that analyzes any image you upload and generates a detailed, copy-ready prompt you can use in Midjourney, Stable Diffusion, DALL·E 3, or any other AI art generator. Upload an image, optionally pick a style, and get your prompt in seconds.",
  },
  {
    q: "Which AI art tools does it support?",
    a: "The prompts are formatted to work with any major AI art tool including Midjourney, Stable Diffusion (all versions), DALL·E 3, Adobe Firefly, Ideogram, Leonardo.ai, and more. The output is structured with subject, style, palette, lighting, and quality tags that are universally understood.",
  },
  {
    q: "Is my uploaded image stored?",
    a: "No. Your image is analyzed in real-time and never persisted to any database. It is sent directly to the Cloudflare AI inference endpoint and discarded immediately after the prompt is generated. We do not store, log, or train on uploaded images.",
  },
  {
    q: "What image formats are accepted?",
    a: "JPG/JPEG, PNG, and WebP images up to 5 MB in file size are supported. For best results, use clear, well-lit images with a distinct subject. Heavily compressed or very small images may produce less detailed prompts.",
  },
  {
    q: "How accurate are the generated prompts?",
    a: "Accuracy depends on image content and chosen style. The LLaVA 1.5 model excels at describing scenes, subjects, and artistic styles. Generated prompts are strong starting points — you may want to refine specifics like exact color names or character details that require human context.",
  },
  {
    q: "Can I customize the prompt output?",
    a: "Yes. Select a style preset (Photorealistic, Anime, Oil Painting, Watercolor, Digital Art, Concept Art, 3D Render, or Pencil Sketch) to guide the analysis. Pro and Team users can also save custom style presets. The Auto Detect option reads the existing aesthetic from the image.",
  },
  {
    q: "Is there an API?",
    a: "REST API access is available on the Team plan. It provides programmatic access to the same image analysis endpoint with higher rate limits and webhook support. See the Pricing page for details, or contact us for enterprise arrangements.",
  },
  {
    q: "How do I upgrade or cancel my plan?",
    a: "Go to your Dashboard, open Settings, and click 'Manage Subscription'. Upgrades are instant and prorated. Cancellations take effect at the end of the current billing period — you keep access until then.",
  },
  {
    q: "What happens if I hit my daily limit on the Free plan?",
    a: "Your limit resets at midnight UTC. You'll see a message in the Studio when you've used all 5 daily analyses. Upgrade to Pro for unlimited analyses, or wait for the reset.",
  },
];

export default function FAQPage() {
  return (
    <div className="bg-white dark:bg-[#111111] min-h-screen">
      {/* Header */}
      <section className="px-5 pt-20 pb-16 text-center border-b border-[#e5e3df] dark:border-[#2a2827]">
        <div className="max-w-2xl mx-auto">
          <p className="text-[11px] font-semibold text-[#5645d4] uppercase tracking-[1px] mb-4">FAQ</p>
          <h1 className="text-5xl sm:text-[56px] font-semibold tracking-[-1px] text-[#1a1a1a] dark:text-[#f0eeec] leading-[1.1] mb-6">
            Frequently asked
            <br />
            <span className="text-[#787671] dark:text-[#7a7773]">questions.</span>
          </h1>
          <p className="text-[18px] text-[#5d5b54] dark:text-[#9a9791] leading-[1.5]">
            Everything you need to know about Prompt Studio. Can&apos;t find an answer?{" "}
            <Link href="/contact" className="text-[#0075de] hover:text-[#005bab] underline underline-offset-4">
              Contact us
            </Link>.
          </p>
        </div>
      </section>

      {/* Accordion */}
      <section className="px-5 py-20">
        <div className="max-w-3xl mx-auto space-y-px border border-[#e5e3df] dark:border-[#2a2827] rounded-[12px] overflow-hidden">
          {FAQS.map((faq, i) => (
            <details
              key={i}
              className="group bg-white dark:bg-[#161616] open:bg-[#fafaf9] dark:open:bg-[#1a1a1a] border-b border-[#e5e3df] dark:border-[#2a2827] last:border-b-0 transition-colors"
            >
              <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none select-none">
                <span className="font-semibold text-[#1a1a1a] dark:text-[#f0eeec] text-[18px] leading-[1.4]">{faq.q}</span>
                <span className="flex-shrink-0 h-6 w-6 rounded-full border border-[#e5e3df] dark:border-[#2a2827] group-open:border-[#5645d4] bg-[#f6f5f4] dark:bg-[#1e1c1a] group-open:bg-[#e6e0f5] dark:group-open:bg-[#1e1a30] flex items-center justify-center transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3 w-3 text-[#787671] dark:text-[#7a7773] group-open:text-[#5645d4] group-open:rotate-45 transition-all duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </summary>
              <div className="px-6 pb-6">
                <p className="text-sm text-[#5d5b54] dark:text-[#9a9791] leading-[1.55]">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[#787671] dark:text-[#7a7773] text-sm mb-6">Still have a question not answered here?</p>
          <Link
            href="/contact"
            className="h-[44px] px-[18px] border border-[#c8c4be] dark:border-[#3a3835] hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a] text-[#1a1a1a] dark:text-[#f0eeec] rounded-[8px] font-medium text-sm transition-colors inline-flex items-center"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
