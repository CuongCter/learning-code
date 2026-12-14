"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/core/auth/AuthProvider";
import { ProgressProvider } from "@/core/progress/ProgressProvider";
import { CardsProvider, type CardRef } from "@/core/srs/CardsProvider";
import { Sidebar, type SidebarSubject } from "./Sidebar";

/** Khung ứng dụng: chặn người chưa đăng nhập và hiển thị sidebar. */
export function AppShell({
  subjects,
  cards,
  children,
}: {
  subjects: SidebarSubject[];
  cards: CardRef[];
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="flex flex-1 items-center justify-center text-muted">
        Đang tải...
      </div>
    );
  }

  return (
    <ProgressProvider>
      <CardsProvider cards={cards}>
        <div className="flex min-h-screen flex-1 flex-col md:flex-row">
          <Sidebar subjects={subjects} />
          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </CardsProvider>
    </ProgressProvider>
  );
}
