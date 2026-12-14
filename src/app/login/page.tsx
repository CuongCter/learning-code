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
      setError(e instanceof Error ? e.message : "Đăng nhập thất bại. Thử lại.");
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Góc học tập</h1>
      <p className="mt-3 font-serif text-lg leading-relaxed text-muted">
        Sổ tay học lập trình của riêng bạn.
      </p>
      <button
        onClick={onClick}
        disabled={loading}
        className="mt-10 rounded-md bg-accent px-4 py-3 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        Đăng nhập bằng Google
      </button>
      {error && (
        <p role="alert" className="mt-4 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </main>
  );
}
