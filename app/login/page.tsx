import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

const description = "Log in to your Ritzzz account to manage your run bookings.";

export const metadata: Metadata = {
  title: "Log in",
  description,
  openGraph: { title: "Log in | Ritzzz Run Club", description, url: "/login" },
};

export default function LoginPage() {
  return (
    <main id="main" className="flex flex-1 items-center justify-center bg-brand-soft px-4 pb-16 pt-28">
      <AuthForm mode="login" />
    </main>
  );
}
