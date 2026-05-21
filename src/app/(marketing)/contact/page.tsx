"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", topic: "General", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "sent">("idle");

  function update(field: keyof typeof form, val: string) {
    setForm((f) => ({ ...f, [field]: val }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  }

  const inputClass =
    "w-full bg-zinc-800 border border-zinc-700 text-zinc-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder:text-zinc-600 transition-colors";

  return (
    <div className="bg-zinc-950 min-h-screen">
      {/* Header */}
      <section className="relative px-5 pt-24 pb-20 text-center border-b border-zinc-900 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(99,102,241,0.12),transparent)]" />
        <div className="relative max-w-2xl mx-auto">
          <p className="text-xs text-indigo-400 uppercase tracking-widest mb-4">Contact</p>
          <h1 className="font-headline text-5xl sm:text-6xl font-black text-zinc-50 leading-tight mb-6">
            Get in touch.
          </h1>
          <p className="text-lg text-zinc-400">
            Questions, feedback, or bug reports — we read everything and reply within 24 hours.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="px-5 py-20">
        <div className="max-w-xl mx-auto">
          {status === "sent" ? (
            <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-12 text-center">
              <div className="h-14 w-14 rounded-full bg-indigo-600/10 border border-indigo-600/30 flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-zinc-100 mb-2">Message sent!</h2>
              <p className="text-sm text-zinc-500">
                Thanks for reaching out. We'll get back to you at <strong className="text-zinc-300">{form.email}</strong> within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-2xl bg-zinc-900 border border-zinc-800 p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Topic</label>
                <select
                  value={form.topic}
                  onChange={(e) => update("topic", e.target.value)}
                  className={inputClass}
                >
                  {["General", "Bug Report", "Feature Request", "Billing", "API Access", "Other"].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Message</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell us what's on your mind…"
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-600/20"
              >
                {status === "loading" ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
