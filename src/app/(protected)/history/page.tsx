"use client";

import { useState } from "react";

const HISTORY = [
  { id: 1, style: "Photorealistic", date: "May 15, 2025", time: "2:14 PM", prompt: "A photorealistic close-up portrait of a young woman with auburn hair and natural freckles, golden hour rim lighting, shallow depth of field, Canon EF 85mm f/1.2L, soft bokeh background, hyper-detailed skin texture, professional color grading, 4K resolution, award-winning portrait photography" },
  { id: 2, style: "Anime", date: "May 14, 2025", time: "11:30 AM", prompt: "A detailed anime illustration of a young sorceress standing atop a floating island, flowing silver robes billowing in cosmic wind, ethereal magic particles, dramatic sunset sky with twin moons, Studio Ghibli aesthetic, soft pastel color palette, cinematic wide shot, high detail" },
  { id: 3, style: "Oil Painting", date: "May 13, 2025", time: "9:05 AM", prompt: "An impressionist oil painting of a Parisian café at dusk, warm amber street lamps reflecting on wet cobblestones, crowds of elegantly dressed figures, Monet-influenced brushstrokes, rich earthy palette with pops of golden yellow, atmospheric depth, heavily textured canvas" },
  { id: 4, style: "Auto Detect", date: "May 12, 2025", time: "4:47 PM", prompt: "A photorealistic architectural visualization of a minimalist luxury living room, floor-to-ceiling windows overlooking a misty mountain range, warm morning light streaming through linen curtains, Scandinavian furniture, travertine surfaces, octane render quality, interior design photograph" },
  { id: 5, style: "Watercolor", date: "May 11, 2025", time: "1:22 PM", prompt: "A delicate watercolor painting of a Japanese garden in autumn, maple leaves in shades of crimson and gold reflecting in a koi pond, traditional stone lantern, soft paper texture visible, loose washes of pigment bleeding at edges, East Asian art influence, contemplative and serene mood" },
  { id: 6, style: "Concept Art", date: "May 10, 2025", time: "10:08 AM", prompt: "Dystopian sci-fi concept art of a massive megacity at night, towering brutalist arcologies wrapped in neon advertisement banners, monorail systems weaving between buildings, rain-slicked streets, Blade Runner aesthetic, dramatic chiaroscuro lighting, ultra-detailed, trending on ArtStation" },
  { id: 7, style: "3D Render", date: "May 9, 2025", time: "3:55 PM", prompt: "A photorealistic 3D render of a futuristic electric sports car on a rain-soaked coastal highway at night, wet asphalt reflecting neon street lights, low-angle dramatic perspective, studio lighting setup, carbon fiber details, 8K resolution, automotive CGI advertisement quality" },
  { id: 8, style: "Pencil Sketch", date: "May 8, 2025", time: "12:10 PM", prompt: "A detailed pencil sketch portrait of an elderly fisherman, deeply lined face with weathered skin, expressive eyes full of life experience, loose gestural lines for the clothing, tight crosshatching for shadows, white charcoal highlights, sketchbook paper texture, classical drawing technique" },
];

const STYLE_COLORS: Record<string, string> = {
  "Photorealistic": "bg-rose-950/50 text-rose-300 border-rose-900/40",
  "Anime": "bg-violet-950/50 text-violet-300 border-violet-900/40",
  "Oil Painting": "bg-emerald-950/50 text-emerald-300 border-emerald-900/40",
  "Auto Detect": "bg-zinc-800 text-zinc-300 border-zinc-700",
  "Watercolor": "bg-pink-950/50 text-pink-300 border-pink-900/40",
  "Concept Art": "bg-amber-950/50 text-amber-300 border-amber-900/40",
  "3D Render": "bg-sky-950/50 text-sky-300 border-sky-900/40",
  "Pencil Sketch": "bg-zinc-800/80 text-zinc-300 border-zinc-700",
};

export default function HistoryPage() {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  async function copy(id: number, prompt: string) {
    await navigator.clipboard.writeText(prompt);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  return (
    <div className="py-12 px-5">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="font-headline text-4xl font-black text-zinc-50 mb-2">History</h1>
          <p className="text-zinc-400">All your generated prompts, most recent first.</p>
        </div>

        {/* List */}
        <div className="space-y-3">
          {HISTORY.map((h) => (
            <div
              key={h.id}
              className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 hover:border-zinc-700 transition-colors group"
            >
              <div className="flex items-start gap-4">
                {/* Color dot / gradient block */}
                <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-950 to-zinc-900 border border-zinc-800 flex items-center justify-center mt-0.5">
                  <span className="text-indigo-400 text-lg">✦</span>
                </div>

                <div className="flex-1 min-w-0">
                  {/* Meta row */}
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        STYLE_COLORS[h.style] ?? "bg-zinc-800 text-zinc-300 border-zinc-700"
                      }`}
                    >
                      {h.style}
                    </span>
                    <span className="text-[11px] text-zinc-600">
                      {h.date} · {h.time}
                    </span>
                  </div>

                  {/* Prompt text */}
                  <p className="text-sm text-zinc-300 leading-relaxed font-mono line-clamp-3">
                    {h.prompt}
                  </p>
                </div>

                {/* Copy button */}
                <button
                  onClick={() => copy(h.id, h.prompt)}
                  className="flex-shrink-0 h-8 px-3 rounded-lg border border-zinc-700 text-zinc-500 hover:text-zinc-200 hover:border-zinc-600 text-xs font-medium flex items-center gap-1.5 transition-colors opacity-0 group-hover:opacity-100"
                  style={{ color: copiedId === h.id ? "#34d399" : undefined }}
                >
                  {copiedId === h.id ? (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      Copied
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state placeholder for future */}
        <div className="mt-8 text-center">
          <p className="text-sm text-zinc-600">
            Showing {HISTORY.length} prompts · Pro plan keeps 30-day history
          </p>
        </div>
      </div>
    </div>
  );
}
