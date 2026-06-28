import { AuthGuard } from "@/components/auth-guard";
import { AppHeader } from "@/layouts/app-header";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <AppHeader />
      <main className="flex flex-1 flex-col">{children}</main>
    </AuthGuard>
  );
}
