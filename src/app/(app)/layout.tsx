import { getReadySubjects, getSubjects } from "@/core/registry";
import { AppShell } from "@/core/ui/AppShell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  // Chỉ truyền dữ liệu tối thiểu cho sidebar (client component).
  const subjects = getReadySubjects().map(({ id, title, icon, color }) => ({
    id,
    title,
    icon,
    color,
  }));
  const cards = getSubjects().flatMap((s) =>
    s.cards.map((c) => ({ subjectId: s.id, cardId: c.id })),
  );
  return (
    <AppShell subjects={subjects} cards={cards}>
      {children}
    </AppShell>
  );
}
