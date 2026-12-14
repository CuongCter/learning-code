import { getSubjects } from "@/core/registry";
import { AppShell } from "@/core/ui/AppShell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  // Chỉ truyền dữ liệu tối thiểu cho sidebar (client component).
  const subjects = getSubjects().map(({ id, title, icon }) => ({ id, title, icon }));
  return <AppShell subjects={subjects}>{children}</AppShell>;
}
