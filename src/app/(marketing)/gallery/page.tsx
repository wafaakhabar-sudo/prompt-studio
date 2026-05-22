import Link from "next/link";
import { ImageCarouselHero } from "@/components/ui/ai-image-generator-hero";

export const metadata = {
  title: "Gallery — Prompt Studio",
};

const HERO_IMAGES = [
  { id: "1", src: "https://images.unsplash.com/photo-1684369176170-463e84248b70?w=400&auto=format&fit=crop&q=60", alt: "AI generated art", rotation: -15 },
  { id: "2", src: "https://images.unsplash.com/photo-1677269465314-d5d2247a0b0c?w=400&auto=format&fit=crop&q=60", alt: "Abstract digital art", rotation: -8 },
  { id: "3", src: "https://images.unsplash.com/photo-1524673360092-e07b7ae58845?w=400&auto=format&fit=crop&q=60", alt: "Futuristic cityscape", rotation: 5 },
  { id: "4", src: "https://images.unsplash.com/photo-1546238232-20216dec9f72?w=400&auto=format&fit=crop&q=60", alt: "Nature photography", rotation: 12 },
  { id: "5", src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&auto=format&fit=crop&q=60", alt: "Music and lights", rotation: -12 },
  { id: "6", src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=400&auto=format&fit=crop&q=60", alt: "Mountain waterfall", rotation: 8 },
  { id: "7", src: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&auto=format&fit=crop&q=60", alt: "Cute dog portrait", rotation: -5 },
  { id: "8", src: "https://images.unsplash.com/photo-1755004609214-c252674df1ca?w=400&auto=format&fit=crop&q=60", alt: "Artistic landscape", rotation: 10 },
];

const SAMPLES = [
  {
    id: 1,
    style: "Photorealistic",
    gradient: "from-[#ffe8d4] to-[#fde0ec]",
    prompt:
      "A photorealistic close-up portrait of a young woman with auburn hair and natural freckles, golden hour rim lighting, shallow depth of field, Canon EF 85mm f/1.2L, soft bokeh background, hyper-detailed skin texture, professional color grading, 4K resolution",
    author: "Zoe M.",
  },
  {
    id: 2,
    style: "Oil Painting",
    gradient: "from-[#d9f3e1] to-[#dcecfa]",
    prompt:
      "An impressionist oil painting of a Parisian café at dusk, warm amber street lamps reflecting on wet cobblestones, crowds of elegantly dressed figures, Monet-influenced brushstrokes, rich earthy palette with pops of golden yellow, atmospheric depth, heavily textured canvas",
    author: "Kai L.",
  },
  {
    id: 3,
    style: "Anime",
    gradient: "from-[#e6e0f5] to-[#fde0ec]",
    prompt:
      "A detailed anime illustration of a young sorceress standing atop a floating island, flowing silver robes billowing in cosmic wind, ethereal magic particles, dramatic sunset sky with twin moons, Studio Ghibli aesthetic, soft pastel color palette, cinematic wide shot",
    author: "Ryo T.",
  },
  {
    id: 4,
    style: "3D Render",
    gradient: "from-[#dcecfa] to-[#d9f3e1]",
    prompt:
      "A photorealistic 3D render of a minimalist luxury living room, floor-to-ceiling windows overlooking a misty mountain range, warm morning light streaming through linen curtains, Scandinavian furniture, travertine surfaces, octane render, architectural visualization quality",
    author: "Ava C.",
  },
  {
    id: 5,
    style: "Watercolor",
    gradient: "from-[#fde0ec] to-[#e6e0f5]",
    prompt:
      "A delicate watercolor painting of a Japanese garden in autumn, maple leaves in shades of crimson and gold reflecting in a koi pond, traditional stone lantern, soft paper texture visible, loose washes of pigment bleeding at edges, East Asian art influence",
    author: "Lily H.",
  },
  {
    id: 6,
    style: "Concept Art",
    gradient: "from-[#ffe8d4] to-[#fef7d6]",
    prompt:
      "Dystopian sci-fi concept art of a massive megacity at night, towering brutalist arcologies wrapped in neon advertisement banners, monorail systems weaving between buildings, rain-slicked streets, Blade Runner aesthetic, dramatic chiaroscuro lighting, ultra-detailed, trending on ArtStation",
    author: "Sam K.",
  },
  {
    id: 7,
    style: "Pencil Sketch",
    gradient: "from-[#f0eeec] to-[#e5e3df]",
    prompt:
      "A detailed pencil sketch portrait of an elderly fisherman, deeply lined face with weathered skin, expressive eyes full of life experience, loose gestural lines for the clothing, tight crosshatching for shadows, white charcoal highlights, sketchbook paper texture",
    author: "Marco B.",
  },
  {
    id: 8,
    style: "Digital Art",
    gradient: "from-[#e6e0f5] to-[#dcecfa]",
    prompt:
      "A vibrant digital art illustration of a futuristic biopunk greenhouse city, bioluminescent plants growing through transparent dome structures, scientists in protective suits tending to giant engineered flora, dynamic perspective, highly saturated jewel-tone palette, concept art style",
    author: "Nova S.",
  },
];

const STYLES = ["All", "Photorealistic", "Oil Painting", "Anime", "3D Render", "Watercolor", "Concept Art", "Pencil Sketch", "Digital Art"];

export default function GalleryPage() {
  return (
    <div className="bg-white dark:bg-[#111111] min-h-screen">
      {/* Image Carousel Hero */}
      <ImageCarouselHero
        title="Create Stunning AI Generated Photos Instantly"
        subtitle="AI Photo Generation"
        description="Transform your ideas into breathtaking visuals — upload any image and get a copy-ready prompt in seconds."
        ctaText="Open Studio"
        ctaHref="/studio"
        images={HERO_IMAGES}
        features={[
          { title: "Realistic Results", description: "Prompts that produce professionally crafted photos every time." },
          { title: "Fast Generation", description: "Turn ideas into images in under 5 seconds." },
          { title: "Diverse Styles", description: "Photorealistic, anime, oil painting, and more." },
        ]}
      />

      {/* Style filter */}
      <section className="px-5 py-6 border-b border-[#e5e3df] dark:border-[#2a2827] bg-[#f6f5f4] dark:bg-[#1a1a1a]">
        <div className="max-w-[1280px] mx-auto flex flex-wrap gap-2">
          {STYLES.map((s) => (
            <span
              key={s}
              className={`h-8 px-4 rounded-full text-xs font-medium inline-flex items-center cursor-pointer transition-colors border ${
                s === "All"
                  ? "bg-[#000000] dark:bg-[#f0eeec] text-white dark:text-[#111111] border-[#000000] dark:border-[#f0eeec]"
                  : "border-[#e5e3df] dark:border-[#2a2827] text-[#787671] dark:text-[#7a7773] hover:border-[#c8c4be] dark:hover:border-[#3a3835] hover:text-[#37352f] dark:hover:text-[#e0dedb]"
              }`}
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="px-5 py-12">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {SAMPLES.map((s) => (
            <div
              key={s.id}
              className="group rounded-[12px] bg-white dark:bg-[#161616] border border-[#e5e3df] dark:border-[#2a2827] overflow-hidden hover:shadow-[rgba(15,15,15,0.08)_0px_4px_12px_0px] dark:hover:shadow-[rgba(0,0,0,0.3)_0px_4px_12px_0px] transition-shadow"
            >
              {/* Image placeholder */}
              <div className={`h-44 bg-gradient-to-br ${s.gradient} relative opacity-90 dark:opacity-60`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl opacity-20">✦</span>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center rounded-full bg-white/80 dark:bg-[#161616]/80 backdrop-blur-sm border border-[#e5e3df] dark:border-[#2a2827] px-2.5 py-1 text-[11px] font-medium text-[#37352f] dark:text-[#e0dedb]">
                    {s.style}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="text-xs text-[#5d5b54] dark:text-[#9a9791] leading-relaxed line-clamp-3 mb-3 font-mono">
                  {s.prompt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-[#a4a097] dark:text-[#5d5a57]">{s.author}</span>
                  <button className="text-[11px] text-[#5645d4] hover:text-[#4534b3] transition-colors font-medium">
                    Copy prompt
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[#787671] dark:text-[#7a7773] mb-6">Generate your own prompts and share them with the community.</p>
          <Link
            href="/studio"
            className="h-[44px] px-[18px] bg-[#5645d4] hover:bg-[#4534b3] text-white rounded-[8px] font-medium text-sm transition-colors inline-flex items-center"
          >
            Open Studio →
          </Link>
        </div>
      </section>
    </div>
  );
}
