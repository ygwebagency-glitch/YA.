import { Suspense } from "react";
import { redirect } from "next/navigation";

import { checkAdminAccess } from "@/server/auth/access-guard";

async function ProtectedAdminEntry() {
  const access = await checkAdminAccess(
    "dashboard:read"
  );

  if (
    !access.allowed &&
    access.reason === "UNAUTHENTICATED"
  ) {
    redirect("/admin/login");
  }

  return (
    <main
      style={{
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
      }}
    >
      <section style={{ maxWidth: "460px" }}>
        <p style={{ color: "#E8845C" }}>
          YA. STUDIO / PRIVATE WORKSPACE
        </p>

        <h1>Workspace unavailable</h1>

        <p style={{ color: "#93A3A5" }}>
          The private dashboard is not enabled yet.
          Authentication and database integration
          must be completed first.
        </p>
      </section>
    </main>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={
      <p role="status" style={{ padding: "24px" }}>
        Checking workspace access...
      </p>
    }>
      <ProtectedAdminEntry />
    </Suspense>
  );
}