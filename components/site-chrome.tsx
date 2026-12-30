"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Hides the public site header/footer on app-like routes (the admin panel
// renders its own sidebar chrome). header/footer are passed as props so the
// server-rendered Navigation/Footer can be conditionally shown client-side.
export function SiteChrome({
  header,
  footer,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const bare = pathname.startsWith("/admin");

  return (
    <>
      {!bare && header}
      <main className="flex-1">{children}</main>
      {!bare && footer}
    </>
  );
}
