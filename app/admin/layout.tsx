import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { AdminShell } from "@/components/AdminShell";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Manage orders, menu, CMS content, gallery and settings for Ruchi Blackpool.",
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
