import type { Metadata } from "next";

import {
  AdminLogin,
} from "@/features/admin/auth/AdminLogin";

export const metadata: Metadata = {
  title: {
    absolute: "Sign In | YA. Studio",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminLoginPage() {
  return (
    <AdminLogin
      previewAvailable={
        process.env.NODE_ENV === "development"
      }
    />
  );
}