"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/core/auth/AuthProvider";
import type { SubjectManifest } from "@/core/types";

export type SidebarSubject = Pick<SubjectManifest, "id" | "title" | "icon">;

export function Sidebar({ subjects }: { subjects: SidebarSubject[] }) {
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  const linkClass = (active: boolean) =>
    `block rounded-md px-3 py-2 text-sm ${
      active
        ? "bg-zinc-200 font-medium dark:bg-zinc-800"
        : "hover:bg-zinc-100 dark:hover:bg-zinc-900"
    }`;

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-zinc-200 p-4 dark:border-zinc-800">
      <Link href="/" className="mb-6 text-lg font-semibold">
        Góc học tập
      </Link>
      <nav className="flex flex-1 flex-col gap-1">
        <Link href="/" className={linkClass(pathname === "/")}>
          Tổng quan
        </Link>
        <div className="mt-4 px-3 text-xs uppercase tracking-wide text-zinc-500">
          Môn học
        </div>
        {subjects.map((s) => (
          <Link
            key={s.id}
            href={`/learn/${s.id}`}
            className={linkClass(pathname.startsWith(`/learn/${s.id}`))}
          >
            {s.icon} {s.title}
          </Link>
        ))}
      </nav>
      <div className="mt-4 border-t border-zinc-200 pt-4 text-sm dark:border-zinc-800">
        <div className="truncate text-zinc-500">
          {user?.displayName ?? user?.email}
        </div>
        <button
          onClick={() => signOut()}
          className="mt-2 text-zinc-500 underline hover:text-zinc-800 dark:hover:text-zinc-200"
        >
          Đăng xuất
        </button>
      </div>
    </aside>
  );
}
