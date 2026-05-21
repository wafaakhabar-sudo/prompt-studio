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
    "w-full bg-white dark:bg-[#1a1a1a] border border-[#c8c4be] dark:border-[#3a3835] text-[#1a1a1a] dark:text-[#f0eeec] rounded-[8px] px-4 py-2.5 text-sm h-[44px] focus:outline-none focus:ring-2 focus:ring-[#5645d4] focus:border-transparent placeholder:text-[#a4a097] dark:placeholder:text-[#5d5a57] transition-colors";

  return (
    <div className="bg-white dark:bg-[#111111] min-h-screen">
      {/* Header */}
      <section className="px-5 pt-20 pb-16 text-center border-b border-[#e5e3df] dark:border-[#2a2827]">
        <div className="max-w-2xl mx-auto">
          <p className="text-[11px] font-semibold text-[#5645d4] uppercase tracking-[1px] mb-4">Contact</p>
          <h1 className="text-5xl sm:text-[56px] font-semibold tracking-[-1px] text-[#1a1a1a] dark:text-[#f0eeec] leading-[1.1] mb-6">
            Get in touch.
          </h1>
          <p className="text-[18px] text-[#5d5b54] dark:text-[#9a9791] leading-[1.5]">
            Questions, feedback, or bug reports — we read everything and reply within 24 hours.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="px-5 py-20">
        <div className="max-w-xl mx-auto">
          {status === "sent" ? (
            <div className="rounded-[12px] bg-white dark:bg-[#161616] border border-[#e5e3df] dark:border-[#2a2827] p-12 text-center">
              <div className="h-14 w-14 rounded-full bg-[#d9f3e1] dark:bg-[#1a2e1d] border border-[#a8d9b5] dark:border-[#2a5a35] flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#1aae39]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-[22px] font-semibold text-[#1a1a1a] dark:text-[#f0eeec] mb-2 leading-[1.3]">Message sent!</h2>
              <p className="text-sm text-[#787671] dark:text-[#7a7773]">
                Thanks for reaching out. We&apos;ll get back to you at <strong className="text-[#37352f] dark:text-[#e0dedb]">{form.email}</strong> within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-[12px] bg-white dark:bg-[#161616] border border-[#e5e3df] dark:border-[#2a2827] p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] font-semibold text-[#a4a097] dark:text-[#5d5a57] uppercase tracking-[1px] mb-1.5">Name</label>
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
                  <label className="block text-[11px] font-semibold text-[#a4a097] dark:text-[#5d5a57] uppercase tracking-[1px] mb-1.5">Email</label>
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
                <label className="block text-[11px] font-semibold text-[#a4a097] dark:text-[#5d5a57] uppercase tracking-[1px] mb-1.5">Topic</label>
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
                <label className="block text-[11px] font-semibold text-[#a4a097] dark:text-[#5d5a57] uppercase tracking-[1px] mb-1.5">Message</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell us what's on your mind…"
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  className="w-full bg-white dark:bg-[#1a1a1a] border border-[#c8c4be] dark:border-[#3a3835] text-[#1a1a1a] dark:text-[#f0eeec] rounded-[8px] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#5645d4] focus:border-transparent placeholder:text-[#a4a097] dark:placeholder:text-[#5d5a57] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full h-[44px] bg-[#5645d4] hover:bg-[#4534b3] text-white rounded-[8px] font-medium text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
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
