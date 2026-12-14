"use client";

import Link from "next/link";
import { useCards } from "@/core/srs/CardsProvider";

export function ReviewLine() {
  const { dueKeys, ready } = useCards();
  if (!ready) return null;

  return dueKeys.length > 0 ? (
    <p className="mt-1 text-sm">
      <Link href="/review" className="font-semibold text-accent underline underline-offset-2">
        Ôn {dueKeys.length} thẻ hôm nay
      </Link>
    </p>
  ) : (
    <p className="mt-1 text-sm text-muted">Không có thẻ cần ôn hôm nay.</p>
  );
}
