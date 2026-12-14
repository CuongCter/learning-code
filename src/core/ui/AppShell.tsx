"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/core/auth/AuthProvider";
import { Sidebar, type SidebarSubject } from "./Sidebar";

/** Khung ứng dụng: chặn người chưa đăng nhập và hiển thị sidebar. */
export function AppShell({
  subjects,
  children,
}: {
  subjects: SidebarSubject[];
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="flex flex-1 items-center justify-center text-zinc-500">
        Đang tải...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-1">
      <Sidebar subjects={subjects} />
      <div className="flex-1 overflow-auto">{children}</div>
    </div>
  );
}
