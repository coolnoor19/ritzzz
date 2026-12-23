import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

const description = "Create your Ritzzz account and book your first run in Bhubaneswar.";

export const metadata: Metadata = {
  title: "Join Now",
  description,
  openGraph: { title: "Join Now | Ritzzz Run Club", description, url: "/register" },
};

export default function RegisterPage() {
  return (
    <main id="main" className="flex flex-1 items-center justify-center bg-brand-soft px-4 pb-16 pt-28">
      <AuthForm mode="register" />
    </main>
  );
}
