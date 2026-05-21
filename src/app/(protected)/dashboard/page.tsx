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
    date: "Today, 2:14 PM",
    prompt:
      "A photorealistic close-up portrait of a young woman with auburn hair and natural freckles, golden hour rim lighting, shallow depth of field, Canon EF 85mm f/1.2L, soft bokeh background...",
  },
  {
    id: 2,
    style: "Anime",
    date: "Yesterday, 11:30 AM",
    prompt:
      "A detailed anime illustration of a young sorceress standing atop a floating island, flowing silver robes billowing in cosmic wind, ethereal magic particles, Studio Ghibli aesthetic...",
  },
  {
    id: 3,
    style: "Oil Painting",
    date: "May 13, 9:05 AM",
    prompt:
      "An impressionist oil painting of a Parisian café at dusk, warm amber street lamps reflecting on wet cobblestones, Monet-influenced brushstrokes, rich earthy palette...",
  },
];

export default function DashboardPage() {
  return (
    <div className="py-12 px-5">
      <div className="max-w-6xl mx-auto">
        {/* Welcome row */}
        <div className="flex items-start justify-between mb-10 gap-4">
          <div>
            <h1 className="font-headline text-4xl font-black text-zinc-50 mb-1">
              Welcome back.
            </h1>
            <p className="text-zinc-500">Here's your Prompt Studio activity.</p>
          </div>
          <Link
            href="/studio"
            className="shrink-0 h-10 px-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-sm transition-colors inline-flex items-center gap-2 shadow-md shadow-indigo-600/20"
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
            <div key={s.label} className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5">
              <p className="text-xs text-zinc-500 mb-2">{s.label}</p>
              <p className="text-3xl font-bold text-zinc-50">
                {s.value}
                {s.suffix && <span className="text-lg text-zinc-500">{s.suffix}</span>}
              </p>
            </div>
          ))}
        </div>

        {/* Recent prompts */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold text-zinc-200">Recent Prompts</h2>
            <Link
              href="/history"
              className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              View all →
            </Link>
          </div>

          <div className="space-y-3">
            {RECENT.map((r) => (
              <div
                key={r.id}
                className="rounded-xl bg-zinc-900 border border-zinc-800 p-4 flex items-start gap-4 hover:border-zinc-700 transition-colors"
              >
                <div className="flex-shrink-0 h-10 w-10 rounded-xl bg-indigo-950/60 border border-indigo-900/40 flex items-center justify-center">
                  <span className="text-indigo-400 text-base">✦</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="text-[11px] bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md font-medium">
                      {r.style}
                    </span>
                    <span className="text-[11px] text-zinc-600">{r.date}</span>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed line-clamp-2 font-mono">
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
            { href: "/studio", label: "Open Studio", desc: "Analyze a new image", icon: "⚡" },
            { href: "/history", label: "Browse History", desc: "Review past prompts", icon: "📋" },
            { href: "/gallery", label: "Visit Gallery", desc: "Explore community prompts", icon: "🎨" },
          ].map((q) => (
            <Link
              key={q.href}
              href={q.href}
              className="rounded-xl bg-zinc-900 border border-zinc-800 p-5 hover:border-zinc-700 transition-colors flex items-center gap-4"
            >
              <span className="text-2xl">{q.icon}</span>
              <div>
                <p className="text-sm font-semibold text-zinc-100">{q.label}</p>
                <p className="text-xs text-zinc-500">{q.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
