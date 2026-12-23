"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GoogleIcon } from "@/components/ui/BrandIcons";
import { Input } from "@/components/ui/input";

interface AuthFormProps {
  mode: "login" | "register";
}

type Errors = Partial<Record<"name" | "email" | "password", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(mode: AuthFormProps["mode"], name: string, email: string, password: string): Errors {
  const errors: Errors = {};
  if (mode === "register" && name.trim().length < 2) errors.name = "Enter your full name.";
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
  if (password.length < 8) errors.password = "Password must be at least 8 characters.";
  return errors;
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const isLogin = mode === "login";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(mode, name, email, password);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setSubmitting(true);
    // Demo only: replace with a real API call later.
    setTimeout(() => router.push("/dashboard"), 600);
  };

  const fieldError = (id: keyof Errors) =>
    errors[id] ? (
      <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-destructive">
        {errors[id]}
      </p>
    ) : null;

  return (
    <div className="w-full max-w-md rounded-2xl border bg-card p-6 shadow-card sm:p-8">
      <h1 className="text-4xl text-ink">{isLogin ? "Welcome back" : "Join Ritzzz"}</h1>
      <p className="mt-2 text-muted-foreground">
        {isLogin ? "Log in to see your bookings." : "Create an account and book your first run."}
      </p>

      <Button type="button" variant="outline" className="mt-6 h-12 w-full rounded-full font-bold">
        <GoogleIcon className="size-5" />
        Continue with Google
      </Button>

      <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
        <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {!isLogin && (
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-bold text-ink">Full name</label>
            <Input
              id="name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="h-12 rounded-xl text-base"
            />
            {fieldError("name")}
          </div>
        )}
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-ink">Email</label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="h-12 rounded-xl text-base"
          />
          {fieldError("email")}
        </div>
        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm font-bold text-ink">Password</label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete={isLogin ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              className="h-12 rounded-xl pr-12 text-base"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute right-1 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:text-ink"
            >
              {showPassword ? <EyeOff className="size-5" aria-hidden="true" /> : <Eye className="size-5" aria-hidden="true" />}
            </button>
          </div>
          {fieldError("password")}
        </div>

        <Button
          type="submit"
          disabled={submitting}
          className="h-12 w-full rounded-full bg-brand text-base font-bold text-white transition-transform hover:scale-[1.02] hover:bg-brand-dark active:scale-95"
        >
          {submitting ? "Please wait..." : isLogin ? "Log in" : "Create account"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {isLogin ? "New to Ritzzz? " : "Already a member? "}
        <Link href={isLogin ? "/register" : "/login"} className="font-bold text-brand hover:underline">
          {isLogin ? "Create an account" : "Log in"}
        </Link>
      </p>
    </div>
  );
}
