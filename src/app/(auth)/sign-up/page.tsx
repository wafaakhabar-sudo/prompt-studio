"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function SignUpPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();

  function update(field: keyof typeof form, val: string) {
    setForm((f) => ({ ...f, [field]: val }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: { full_name: form.name },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else if (data.session) {
      // Email confirmation is OFF — user is logged in immediately
      router.push("/dashboard");
    } else {
      // Email confirmation is ON — session is null until confirmed
      setMessage("Check your email to confirm your account, then sign in.");
      setLoading(false);
    }
  }

  async function handleGoogleSignUp() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  }

  const inputClass =
    "w-full bg-white dark:bg-[#1a1a1a] border border-[#c8c4be] dark:border-[#3a3835] text-[#1a1a1a] dark:text-[#f0eeec] rounded-[8px] px-4 py-2.5 text-sm h-[44px] focus:outline-none focus:ring-2 focus:ring-[#5645d4] focus:border-transparent placeholder:text-[#a4a097] dark:placeholder:text-[#5d5a57] transition-colors";

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-[36px] font-semibold tracking-[-0.5px] text-[#1a1a1a] dark:text-[#f0eeec] mb-2 leading-[1.2]">Start for free.</h1>
        <p className="text-sm text-[#787671] dark:text-[#7a7773]">
          Create your Prompt Studio account — no credit card required.
        </p>
      </div>

      <div className="rounded-[12px] bg-white dark:bg-[#161616] border border-[#e5e3df] dark:border-[#2a2827] p-6">
        {/* OAuth */}
        <button
          type="button"
          onClick={handleGoogleSignUp}
          className="w-full h-[44px] flex items-center justify-center gap-3 border border-[#c8c4be] dark:border-[#3a3835] hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a] text-[#1a1a1a] dark:text-[#f0eeec] rounded-[8px] text-sm font-medium transition-colors mb-5"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Continue with Google
        </button>

        <div className="relative mb-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#e5e3df] dark:border-[#2a2827]" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white dark:bg-[#161616] px-3 text-xs text-[#a4a097] dark:text-[#5d5a57]">or sign up with email</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-[#a4a097] dark:text-[#5d5a57] uppercase tracking-[1px] mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              autoComplete="name"
              placeholder="Jane Smith"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#a4a097] dark:text-[#5d5a57] uppercase tracking-[1px] mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#a4a097] dark:text-[#5d5a57] uppercase tracking-[1px] mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              autoComplete="new-password"
              placeholder="At least 8 characters"
              minLength={8}
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              className={inputClass}
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}
          {message && (
            <p className="text-green-600 dark:text-green-400 text-sm text-center">{message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-[44px] bg-[#5645d4] hover:bg-[#4534b3] text-white rounded-[8px] font-medium text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading && <LoadingSpinner size={14} />}
            {loading ? "Creating account…" : "Create Free Account"}
          </button>
        </form>

        <p className="text-[11px] text-[#a4a097] dark:text-[#5d5a57] text-center mt-4 leading-relaxed">
          By signing up, you agree to our{" "}
          <Link href="/terms" className="text-[#787671] dark:text-[#7a7773] hover:text-[#37352f] dark:hover:text-[#e0dedb] underline underline-offset-2">Terms</Link>
          {" "}and{" "}
          <Link href="/privacy" className="text-[#787671] dark:text-[#7a7773] hover:text-[#37352f] dark:hover:text-[#e0dedb] underline underline-offset-2">Privacy Policy</Link>.
        </p>
      </div>

      <p className="text-center text-sm text-[#787671] dark:text-[#7a7773] mt-6">
        Already have an account?{" "}
        <Link href="/sign-in" className="text-[#5645d4] hover:text-[#4534b3] font-medium transition-colors">
          Sign in
        </Link>
      </p>
    </div>
  );
}
