"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import DropZone from "@/components/DropZone";
import { useAuth } from "@/context/AuthContext";

const FREE_TRIES_KEY = "ps_free_tries";
const MAX_FREE_TRIES = 2;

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
  const { user, loading: authLoading } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [style, setStyle] = useState("");
  const [prompt, setPrompt] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [triesUsed, setTriesUsed] = useState(0);
  const [showSignInGate, setShowSignInGate] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(FREE_TRIES_KEY);
    setTriesUsed(stored ? parseInt(stored, 10) : 0);
  }, []);

  const isGuest = !authLoading && !user;
  const triesRemaining = Math.max(0, MAX_FREE_TRIES - triesUsed);
  const triesExhausted = isGuest && triesUsed >= MAX_FREE_TRIES;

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

    if (triesExhausted) {
      setShowSignInGate(true);
      return;
    }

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

      if (isGuest) {
        const newCount = triesUsed + 1;
        setTriesUsed(newCount);
        localStorage.setItem(FREE_TRIES_KEY, String(newCount));
        if (newCount >= MAX_FREE_TRIES) {
          setShowSignInGate(true);
        }
      }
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
    <>
      <div className="py-12 px-5">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-[36px] font-semibold tracking-[-0.5px] text-[#1a1a1a] dark:text-[#f0eeec] mb-2 leading-[1.2]">Studio</h1>
            <p className="text-[#787671] dark:text-[#7a7773] text-[16px]">
              Upload an image to generate a detailed AI art prompt.
            </p>
          </div>

          <div className="space-y-5">
            {/* Drop zone or image preview */}
            {!file ? (
              <DropZone onFileSelect={handleFileSelect} />
            ) : (
              <div className="relative rounded-[12px] overflow-hidden border border-[#e5e3df] dark:border-[#2a2827] group">
                <img
                  src={preview!}
                  alt="Selected image"
                  className="w-full max-h-80 object-cover"
                />
                <button
                  onClick={reset}
                  className="absolute top-3 right-3 h-8 w-8 rounded-[8px] bg-white/90 dark:bg-[#111111]/90 backdrop-blur-sm border border-[#e5e3df] dark:border-[#2a2827] text-[#787671] dark:text-[#7a7773] hover:text-[#1a1a1a] dark:hover:text-[#f0eeec] flex items-center justify-center transition-colors"
                  aria-label="Remove image"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="absolute bottom-3 left-3">
                  <span className="inline-flex items-center rounded-full bg-white/90 dark:bg-[#111111]/90 backdrop-blur-sm border border-[#e5e3df] dark:border-[#2a2827] px-3 py-1 text-xs text-[#37352f] dark:text-[#e0dedb]">
                    {file.name}
                  </span>
                </div>
              </div>
            )}

            {/* Controls row */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
              <div className="flex-1">
                <label className="block text-[11px] font-semibold text-[#a4a097] dark:text-[#5d5a57] uppercase tracking-[1px] mb-1.5">
                  Style Preset
                </label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full bg-white dark:bg-[#161616] border border-[#c8c4be] dark:border-[#3a3835] text-[#1a1a1a] dark:text-[#f0eeec] rounded-[8px] px-4 py-2.5 text-sm h-[44px] focus:outline-none focus:ring-2 focus:ring-[#5645d4] focus:border-transparent cursor-pointer transition-colors"
                >
                  {STYLES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col items-end gap-1.5">
                <button
                  onClick={analyze}
                  disabled={!file || loading}
                  className="h-[44px] px-[18px] bg-[#5645d4] hover:bg-[#4534b3] text-white rounded-[8px] font-medium text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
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

                {/* Free tries indicator — guests only */}
                {isGuest && !triesExhausted && (
                  <p className="text-[11px] text-[#a4a097] dark:text-[#5d5a57]">
                    {triesRemaining} free {triesRemaining === 1 ? "analysis" : "analyses"} left •{" "}
                    <Link href="/sign-up" className="text-[#5645d4] hover:underline">
                      Sign up
                    </Link>{" "}
                    for unlimited
                  </p>
                )}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-[8px] border border-[#f5c0c0] dark:border-[#5a2020] bg-[#fff5f5] dark:bg-[#2a1515] px-4 py-3">
                <p className="text-sm text-[#e03131]">{error}</p>
              </div>
            )}

            {/* Prompt result */}
            {prompt && (
              <div className="rounded-[12px] bg-white dark:bg-[#161616] border border-[#e5e3df] dark:border-[#2a2827] overflow-hidden shadow-[rgba(15,15,15,0.08)_0px_4px_12px_0px]">
                <div className="flex items-center justify-between px-5 py-4 border-b border-[#e5e3df] dark:border-[#2a2827]">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-[#5645d4]" />
                    <span className="text-sm font-semibold text-[#37352f] dark:text-[#e0dedb]">Generated Prompt</span>
                  </div>
                  <button
                    onClick={copy}
                    className="flex items-center gap-1.5 text-xs transition-colors"
                    style={{ color: copied ? "#1aae39" : undefined }}
                    aria-label="Copy prompt"
                  >
                    <span className={copied ? "text-[#1aae39]" : "text-[#787671] dark:text-[#7a7773]"}>
                      {copied ? (
                        <span className="flex items-center gap-1.5">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          Copied!
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 002-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                          </svg>
                          Copy prompt
                        </span>
                      )}
                    </span>
                  </button>
                </div>
                <div className="px-5 py-5">
                  <p className="text-[#37352f] dark:text-[#e0dedb] text-sm leading-[1.55] font-mono">{prompt}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sign-in gate modal */}
      {showSignInGate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowSignInGate(false)}
          />
          <div className="relative bg-white dark:bg-[#161616] rounded-[16px] border border-[#e5e3df] dark:border-[#2a2827] p-8 max-w-sm w-full shadow-2xl">
            <button
              onClick={() => setShowSignInGate(false)}
              className="absolute top-4 right-4 h-7 w-7 rounded-full flex items-center justify-center text-[#787671] hover:text-[#1a1a1a] dark:hover:text-[#f0eeec] hover:bg-[#f6f5f4] dark:hover:bg-[#2a2827] transition-colors"
              aria-label="Close"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="text-center">
              <div className="h-12 w-12 rounded-full bg-[#f0eeff] dark:bg-[#1e1a40] flex items-center justify-center mx-auto mb-4">
                <span className="text-[#5645d4] text-xl">✦</span>
              </div>
              <h2 className="text-[20px] font-semibold text-[#1a1a1a] dark:text-[#f0eeec] mb-2">
                You've used your 2 free tries
              </h2>
              <p className="text-sm text-[#787671] dark:text-[#7a7773] mb-6">
                Sign up free to get unlimited AI prompt generation — no credit card required.
              </p>

              <div className="space-y-3">
                <Link
                  href="/sign-up"
                  className="block w-full h-10 bg-[#5645d4] hover:bg-[#4534b3] text-white rounded-[8px] font-medium text-sm transition-colors flex items-center justify-center"
                >
                  Create free account
                </Link>
                <Link
                  href="/sign-in"
                  className="block w-full h-10 border border-[#e5e3df] dark:border-[#2a2827] text-[#37352f] dark:text-[#e0dedb] hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a] rounded-[8px] font-medium text-sm transition-colors flex items-center justify-center"
                >
                  Sign in
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
