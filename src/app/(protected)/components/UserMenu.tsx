"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { createClient } from "@/lib/supabase/client";

export function UserMenu() {
  const { user, loading } = useAuth();
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/sign-in");
  }

  if (loading) return <div className="h-8 w-8" />;

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/sign-in"
          className="h-8 px-3 text-xs font-medium text-[#5d5b54] dark:text-[#9a9791] hover:text-[#1a1a1a] dark:hover:text-[#f0eeec] hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a] rounded-[6px] transition-colors inline-flex items-center"
        >
          Sign in
        </Link>
        <Link
          href="/sign-up"
          className="h-8 px-3 text-xs font-semibold bg-[#5645d4] hover:bg-[#4534b3] text-white rounded-[6px] transition-colors inline-flex items-center"
        >
          Sign up free
        </Link>
      </div>
    );
  }

  const initial = user.email?.[0]?.toUpperCase() ?? "U";

  return (
    <div className="flex items-center gap-3">
      <div
        title={user.email}
        className="h-8 w-8 rounded-full bg-[#5645d4] flex items-center justify-center text-[11px] font-semibold text-white select-none"
      >
        {initial}
      </div>
      <button
        onClick={handleSignOut}
        className="text-xs text-[#787671] dark:text-[#7a7773] hover:text-[#37352f] dark:hover:text-[#e0dedb] transition-colors"
      >
        Sign out
      </button>
    </div>
  );
}
