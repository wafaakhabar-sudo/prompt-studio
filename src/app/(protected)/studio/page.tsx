"use client";

import { useState, useCallback } from "react";
import DropZone from "@/components/DropZone";

const STYLES = [
  { value: "", label: "Auto Detect" },
  { value: "photorealistic", label: "Photorealistic" },
  { value: "anime", label: "Anime / Manga" },
  { value: "oil painting", label: "Oil Painting" },
  { value: "watercolor", label: "Watercolor" },
  { value: "digital art", label: "Digital Art" },
  { value: "concept art", label: "Concept Art" },
  { value: "3D render", label: "3D Render" },
  { value: "sketch", label: "Pencil Sketch" },
];

export default function StudioPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [style, setStyle] = useState("");
  const [prompt, setPrompt] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFileSelect = useCallback(
    (f: File) => {
      setFile(f);
      setPrompt(null);
      setError(null);
      if (preview) URL.revokeObjectURL(preview);
      setPreview(URL.createObjectURL(f));
    },
    [preview]
  );

  async function analyze() {
    if (!file) return;
    setLoading(true);
    setError(null);
    setPrompt(null);

    const fd = new FormData();
    fd.append("image", file);
    if (style) fd.append("style", style);

    try {
      const res = await fetch("/api/analyze", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Analysis failed");
      setPrompt(data.prompt);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function copy() {
    if (!prompt) return;
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function reset() {
    setFile(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setPrompt(null);
    setError(null);
  }

  return (
    <div className="py-12 px-5">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="font-headline text-4xl font-black text-zinc-50 mb-2">Studio</h1>
          <p className="text-zinc-400">
            Upload an image to generate a detailed AI art prompt.
          </p>
        </div>

        <div className="space-y-6">
          {/* Drop zone or image preview */}
          {!file ? (
            <DropZone onFileSelect={handleFileSelect} />
          ) : (
            <div className="relative rounded-2xl overflow-hidden border border-zinc-800 group">
              <img
                src={preview!}
                alt="Selected image"
                className="w-full max-h-80 object-cover"
              />
              <button
                onClick={reset}
                className="absolute top-3 right-3 h-8 w-8 rounded-lg bg-zinc-900/80 backdrop-blur-sm border border-zinc-700 text-zinc-400 hover:text-zinc-100 flex items-center justify-center transition-colors"
                aria-label="Remove image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="absolute bottom-3 left-3">
                <span className="inline-flex items-center rounded-full bg-zinc-900/80 backdrop-blur-sm border border-zinc-700 px-3 py-1 text-xs text-zinc-300">
                  {file.name}
                </span>
              </div>
            </div>
          )}

          {/* Controls row */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
            <div className="flex-1">
              <label className="block text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
                Style Preset
              </label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 text-zinc-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent cursor-pointer transition-colors"
              >
                {STYLES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={analyze}
              disabled={!file || loading}
              className="h-11 px-6 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg shadow-indigo-600/20"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Analyzing…
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Generate Prompt
                </>
              )}
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-xl border border-red-900/40 bg-red-950/20 px-4 py-3">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          {/* Prompt result */}
          {prompt && (
            <div className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-indigo-400" />
                  <span className="text-sm font-semibold text-zinc-300">Generated Prompt</span>
                </div>
                <button
                  onClick={copy}
                  className="flex items-center gap-1.5 text-xs transition-colors"
                  style={{ color: copied ? "#34d399" : "#a1a1aa" }}
                >
                  {copied ? (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      Copy prompt
                    </>
                  )}
                </button>
              </div>
              <div className="px-5 py-5">
                <p className="text-zinc-200 text-sm leading-relaxed font-mono">{prompt}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
