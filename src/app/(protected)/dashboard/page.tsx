import Link from "next/link";

export const metadata = {
  title: "Dashboard — Prompt Studio",
};

const STATS = [
  { label: "Total Prompts", value: "47" },
  { label: "This Month", value: "12" },
  { label: "Avg. Length", value: "284", suffix: " chars" },
  { label: "Favorite Style", value: "Auto" },
];

const RECENT = [
  {
    id: 1,
    style: "Photorealistic",
    styleBg: "#ffe8d4",
    styleText: "#793400",
    date: "Today, 2:14 PM",
    prompt:
      "A photorealistic close-up portrait of a young woman with auburn hair and natural freckles, golden hour rim lighting, shallow depth of field, Canon EF 85mm f/1.2L, soft bokeh background...",
  },
  {
    id: 2,
    style: "Anime",
    styleBg: "#e6e0f5",
    styleText: "#391c57",
    date: "Yesterday, 11:30 AM",
    prompt:
      "A detailed anime illustration of a young sorceress standing atop a floating island, flowing silver robes billowing in cosmic wind, ethereal magic particles, Studio Ghibli aesthetic...",
  },
  {
    id: 3,
    style: "Oil Painting",
    styleBg: "#d9f3e1",
    styleText: "#1a7a2e",
    date: "May 13, 9:05 AM",
    prompt:
      "An impressionist oil painting of a Parisian café at dusk, warm amber street lamps reflecting on wet cobblestones, Monet-influenced brushstrokes, rich earthy palette...",
  },
];

export default function DashboardPage() {
  return (
    <div className="py-12 px-5">
      <div className="max-w-[1280px] mx-auto">
        {/* Welcome row */}
        <div className="flex items-start justify-between mb-10 gap-4">
          <div>
            <h1 className="text-[36px] font-semibold tracking-[-0.5px] text-[#1a1a1a] dark:text-[#f0eeec] mb-1 leading-[1.2]">
              Welcome back.
            </h1>
            <p className="text-[#787671] dark:text-[#7a7773]">Here&apos;s your Prompt Studio activity.</p>
          </div>
          <Link
            href="/studio"
            className="shrink-0 h-[44px] px-[18px] bg-[#5645d4] hover:bg-[#4534b3] text-white rounded-[8px] font-medium text-sm transition-colors inline-flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            New Analysis
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {STATS.map((s) => (
            <div key={s.label} className="rounded-[12px] bg-white dark:bg-[#161616] border border-[#e5e3df] dark:border-[#2a2827] p-5">
              <p className="text-xs text-[#a4a097] dark:text-[#5d5a57] mb-2">{s.label}</p>
              <p className="text-3xl font-semibold text-[#1a1a1a] dark:text-[#f0eeec] tracking-[-0.5px]">
                {s.value}
                {s.suffix && <span className="text-lg text-[#787671] dark:text-[#7a7773] font-normal">{s.suffix}</span>}
              </p>
            </div>
          ))}
        </div>

        {/* Recent prompts */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[18px] font-semibold text-[#1a1a1a] dark:text-[#f0eeec] leading-[1.4]">Recent Prompts</h2>
            <Link
              href="/history"
              className="text-sm text-[#0075de] hover:text-[#005bab] transition-colors"
            >
              View all →
            </Link>
          </div>

          <div className="space-y-3">
            {RECENT.map((r) => (
              <div
                key={r.id}
                className="rounded-[12px] bg-white dark:bg-[#161616] border border-[#e5e3df] dark:border-[#2a2827] p-4 flex items-start gap-4 hover:shadow-[rgba(15,15,15,0.08)_0px_4px_12px_0px] transition-shadow"
              >
                <div className="flex-shrink-0 h-10 w-10 rounded-[8px] flex items-center justify-center" style={{ backgroundColor: r.styleBg }}>
                  <span className="text-base" style={{ color: r.styleText }}>✦</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1.5">
                    <span
                      className="text-[11px] px-2 py-0.5 rounded-[6px] font-semibold"
                      style={{ backgroundColor: r.styleBg, color: r.styleText }}
                    >
                      {r.style}
                    </span>
                    <span className="text-[11px] text-[#a4a097] dark:text-[#5d5a57]">{r.date}</span>
                  </div>
                  <p className="text-sm text-[#37352f] dark:text-[#e0dedb] leading-[1.55] line-clamp-2 font-mono">
                    {r.prompt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { href: "/studio", label: "Open Studio", desc: "Analyze a new image", bg: "#e6e0f5", icon: "⚡" },
            { href: "/history", label: "Browse History", desc: "Review past prompts", bg: "#d9f3e1", icon: "📋" },
            { href: "/gallery", label: "Visit Gallery", desc: "Explore community prompts", bg: "#dcecfa", icon: "🎨" },
          ].map((q) => (
            <Link
              key={q.href}
              href={q.href}
              className="rounded-[12px] bg-white dark:bg-[#161616] border border-[#e5e3df] dark:border-[#2a2827] p-5 hover:shadow-[rgba(15,15,15,0.08)_0px_4px_12px_0px] transition-shadow flex items-center gap-4"
            >
              <div className="h-10 w-10 rounded-[8px] flex items-center justify-center text-xl flex-shrink-0" style={{ backgroundColor: q.bg }}>
                {q.icon}
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1a1a1a] dark:text-[#f0eeec]">{q.label}</p>
                <p className="text-xs text-[#787671] dark:text-[#7a7773]">{q.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
