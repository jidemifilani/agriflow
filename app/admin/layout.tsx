import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifySessionToken, SESSION_COOKIE } from "@/lib/auth";
import { AdminShell } from "@/components/admin/admin-shell";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const store = await cookies();
  const session = verifySessionToken(store.get(SESSION_COOKIE)?.value);

  if (!session) {
    redirect("/auth/login?next=/admin");
  }

  return <AdminShell user={session}>{children}</AdminShell>;
}
