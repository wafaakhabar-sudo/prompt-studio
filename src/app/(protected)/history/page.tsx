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

const STYLE_COLORS: Record<string, { bg: string; text: string }> = {
  "Photorealistic": { bg: "#ffe8d4", text: "#793400" },
  "Anime":          { bg: "#e6e0f5", text: "#391c57" },
  "Oil Painting":   { bg: "#d9f3e1", text: "#1a7a2e" },
  "Auto Detect":    { bg: "#f0eeec", text: "#5d5b54" },
  "Watercolor":     { bg: "#fde0ec", text: "#a02e6d" },
  "Concept Art":    { bg: "#fef7d6", text: "#793400" },
  "3D Render":      { bg: "#dcecfa", text: "#005bab" },
  "Pencil Sketch":  { bg: "#f0eeec", text: "#5d5b54" },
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
          <h1 className="text-[36px] font-semibold tracking-[-0.5px] text-[#1a1a1a] dark:text-[#f0eeec] mb-2 leading-[1.2]">History</h1>
          <p className="text-[#787671] dark:text-[#7a7773]">All your generated prompts, most recent first.</p>
        </div>

        {/* List */}
        <div className="space-y-3">
          {HISTORY.map((h) => {
            const colors = STYLE_COLORS[h.style] ?? { bg: "#f0eeec", text: "#5d5b54" };
            return (
              <div
                key={h.id}
                className="rounded-[12px] bg-white dark:bg-[#161616] border border-[#e5e3df] dark:border-[#2a2827] p-5 hover:shadow-[rgba(15,15,15,0.08)_0px_4px_12px_0px] transition-shadow group"
              >
                <div className="flex items-start gap-4">
                  {/* Color block */}
                  <div
                    className="flex-shrink-0 h-12 w-12 rounded-[12px] flex items-center justify-center mt-0.5"
                    style={{ backgroundColor: colors.bg }}
                  >
                    <span className="text-lg" style={{ color: colors.text }}>✦</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    {/* Meta row */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span
                        className="inline-flex items-center rounded-[6px] px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{ backgroundColor: colors.bg, color: colors.text }}
                      >
                        {h.style}
                      </span>
                      <span className="text-[11px] text-[#a4a097] dark:text-[#5d5a57]">
                        {h.date} · {h.time}
                      </span>
                    </div>

                    {/* Prompt text */}
                    <p className="text-sm text-[#37352f] dark:text-[#e0dedb] leading-[1.55] font-mono line-clamp-3">
                      {h.prompt}
                    </p>
                  </div>

                  {/* Copy button */}
                  <button
                    onClick={() => copy(h.id, h.prompt)}
                    className="flex-shrink-0 h-8 px-3 rounded-[6px] border border-[#e5e3df] dark:border-[#2a2827] text-[#787671] dark:text-[#7a7773] hover:text-[#1a1a1a] dark:hover:text-[#f0eeec] hover:border-[#c8c4be] dark:hover:border-[#3a3835] text-xs font-medium flex items-center gap-1.5 transition-colors opacity-0 group-hover:opacity-100"
                    style={{ color: copiedId === h.id ? "#1aae39" : undefined }}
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
            );
          })}
        </div>

        {/* Footer note */}
        <div className="mt-8 text-center">
          <p className="text-sm text-[#a4a097] dark:text-[#5d5a57]">
            Showing {HISTORY.length} prompts · Pro plan keeps 30-day history
          </p>
        </div>
      </div>
    </div>
  );
}
