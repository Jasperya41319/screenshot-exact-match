import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { BrandName } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthUser } from "@/hooks/useAuthUser";
import { supabase } from "@/integrations/supabase/client";

type Mode = "signin" | "signup";

const COPY = {
  signin: {
    title: "登入 Sign in",
    subtitle: "歡迎回來，登入後查看你的航線追蹤。",
    submit: "登入 / Sign in",
    busy: "登入中…",
  },
  signup: {
    title: "註冊 Sign up",
    subtitle: "建立帳號，開始追蹤機票降價。",
    submit: "建立帳號 / Sign up",
    busy: "建立中…",
  },
} as const;

export function AuthForm({ mode }: { mode: Mode }) {
  const navigate = useNavigate();
  const user = useAuthUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const copy = COPY[mode];

  // Someone already signed in has no use for this page.
  useEffect(() => {
    if (user) void navigate({ to: "/app", replace: true });
  }, [user, navigate]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (signUpError) throw signUpError;
        if (!data.session) {
          setNotice("請到信箱點擊確認連結後再登入。Check your email to confirm your account.");
          return;
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;
      }
      await navigate({ to: "/app", replace: true });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "發生錯誤，請再試一次。");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background bg-aurora">
      <header className="mx-auto w-full max-w-6xl px-5 py-5">
        <Link to="/" className="inline-flex">
          <BrandName />
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center px-5 pb-16">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card/80 p-7 shadow-glow backdrop-blur-sm sm:p-9">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{copy.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{copy.subtitle}</p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">密碼 Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="至少 6 個字元"
              />
            </div>

            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}
            {notice ? (
              <p role="status" className="text-sm text-success">
                {notice}
              </p>
            ) : null}

            <Button
              type="submit"
              disabled={busy}
              className="h-11 w-full bg-brand-gradient text-primary-foreground shadow-glow hover:opacity-90"
            >
              {busy ? copy.busy : copy.submit}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {mode === "signin" ? (
              <>
                還沒有帳號？{" "}
                <Link to="/signup" className="font-medium text-primary-glow hover:underline">
                  註冊 Sign up
                </Link>
              </>
            ) : (
              <>
                已經有帳號？{" "}
                <Link to="/auth" className="font-medium text-primary-glow hover:underline">
                  登入 Sign in
                </Link>
              </>
            )}
          </p>
        </div>
      </main>
    </div>
  );
}
