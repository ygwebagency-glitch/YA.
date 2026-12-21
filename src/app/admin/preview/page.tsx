import { notFound } from "next/navigation";

import { AdminShell } from "@/features/admin/AdminShell";

export default function AdminPreviewPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return <AdminShell preview />;
}