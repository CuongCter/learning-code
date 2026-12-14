"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";
import { useAuth } from "@/core/auth/AuthProvider";
import { useCards } from "@/core/srs/CardsProvider";
import type { SubjectManifest } from "@/core/types";

export type SidebarSubject = Pick<SubjectManifest, "id" | "title" | "icon" | "color">;

export function Sidebar({ subjects }: { subjects: SidebarSubject[] }) {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const { dueKeys, ready } = useCards();
  const name = user?.displayName ?? user?.email ?? "";

  const itemClass = (active: boolean) =>
    `flex shrink-0 items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors ${
      active
        ? "bg-ink/[0.07] font-semibold text-ink"
        : "text-muted hover:bg-ink/[0.04] hover:text-ink"
    }`;

  return (
    <aside className="flex shrink-0 flex-col gap-2 border-b border-line bg-surface p-3 md:sticky md:top-0 md:h-screen md:w-64 md:gap-0 md:border-r md:border-b-0 md:p-5">
      <div className="flex items-center justify-between md:block">
        <Link href="/" className="text-lg font-bold tracking-tight">
          Góc học tập
        </Link>
        <div className="flex items-center gap-3 text-sm md:hidden">
          <span className="max-w-32 truncate text-muted">{name}</span>
          <button onClick={() => signOut()} className="text-muted underline">
            Đăng xuất
          </button>
        </div>
      </div>

      <nav
        aria-label="Điều hướng chính"
        className="flex gap-1 overflow-x-auto md:mt-8 md:flex-1 md:flex-col md:overflow-visible"
      >
        <Link href="/" className={itemClass(pathname === "/")}>
          Tổng quan
        </Link>
        <Link href="/review" className={itemClass(pathname.startsWith("/review"))}>
          Ôn tập
          {ready && dueKeys.length > 0 && (
            <span className="rounded-full bg-accent px-1.5 text-xs font-semibold text-accent-ink">
              {dueKeys.length}
              <span className="sr-only"> thẻ cần ôn</span>
            </span>
          )}
        </Link>
        <Link href="/subjects" className={itemClass(pathname.startsWith("/subjects"))}>
          Môn học
        </Link>
        <Link href="/paths" className={itemClass(pathname.startsWith("/paths"))}>
          Lộ trình
        </Link>
        <div className="hidden px-3 pt-6 pb-1 text-xs font-medium text-muted md:block">
          Đang học được
        </div>
        {subjects.map((s) => (
          <Link
            key={s.id}
            href={`/learn/${s.id}`}
            className={itemClass(pathname.startsWith(`/learn/${s.id}`))}
            style={{ "--subject": s.color ?? "var(--accent)" } as CSSProperties}
          >
            <span
              aria-hidden
              className="h-4 w-1.5 rounded-full bg-[var(--subject)]"
            />
            {s.title}
          </Link>
        ))}
      </nav>

      <div className="hidden border-t border-line pt-4 text-sm md:block">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-xs font-semibold text-accent-ink"
          >
            {name.slice(0, 1).toUpperCase()}
          </span>
          <span className="truncate text-muted">{name}</span>
        </div>
        <button
          onClick={() => signOut()}
          className="mt-3 text-muted underline-offset-2 hover:text-ink hover:underline"
        >
          Đăng xuất
        </button>
      </div>
    </aside>
  );
}
