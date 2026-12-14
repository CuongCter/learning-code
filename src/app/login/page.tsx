"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/core/auth/AuthProvider";

export default function LoginPage() {
  const { user, loading, signInWithGoogle } = useAuth();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && user) router.replace("/");
  }, [loading, user, router]);

  async function onClick() {
    setError(null);
    try {
      await signInWithGoogle();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Đăng nhập thất bại");
    }
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-3xl font-semibold">Góc học tập</h1>
      <p className="text-zinc-500">Đăng nhập để tiếp tục.</p>
      <button
        onClick={onClick}
        disabled={loading}
        className="rounded-md bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
      >
        Đăng nhập bằng Google
      </button>
      {error && <p className="max-w-sm text-center text-sm text-red-600">{error}</p>}
    </main>
  );
}
