import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router";
import { LogOut, Radar } from "lucide-react";

import { BrandName } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { usePageMeta, type PageMetaTag } from "@/hooks/usePageMeta";
import { supabase } from "@/integrations/supabase/client";

import { useAuthenticatedUser } from "./route";

const META: PageMetaTag[] = [
  { title: "Dashboard — Flight Price Notifier" },
  { name: "description", content: "你的航線追蹤儀表板。" },
  { name: "robots", content: "noindex" },
];

export function AppHome() {
  usePageMeta(META);
  const user = useAuthenticatedUser();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate("/auth", { replace: true });
  }

  return (
    <div className="flex min-h-screen flex-col bg-background bg-aurora">
      <header className="border-b border-border bg-background/70 backdrop-blur-md">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4">
          <Link to="/" className="min-w-0">
            <BrandName />
          </Link>
          <Button variant="outline" onClick={handleSignOut} className="shrink-0">
            <LogOut />
            Sign Out
          </Button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-16 sm:py-24">
        <p className="text-sm font-medium text-primary-glow">Dashboard</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight break-all text-foreground sm:text-3xl">
          Hi {user.email}
        </h1>

        <div className="mt-8 rounded-2xl border border-border bg-card/80 p-7 sm:p-9">
          <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent text-primary-glow">
            <Radar className="size-5" />
          </span>
          <p className="mt-5 text-lg leading-relaxed text-foreground">
            你的航線追蹤儀表板即將上線 — 下一個里程碑會加上訂閱航線的功能。
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Your dashboard is coming soon. Route-subscription will be added in the next milestone.
          </p>
        </div>
      </main>
    </div>
  );
}
