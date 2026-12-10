import { Link, createFileRoute } from "@tanstack/react-router";
import { BellRing, CalendarX2, Radar, type LucideIcon } from "lucide-react";

import { BrandName } from "@/components/BrandMark";
import { Reveal } from "@/components/Reveal";
import { useAuthUser } from "@/hooks/useAuthUser";

const TITLE = "Flight Price Notifier 機票降價通知";
const DESCRIPTION =
  "設定航線與目標價，機票降價就通知你。Set a route and a target price — we email you when the fare drops.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FEATURES: { icon: LucideIcon; title: string; english: string; body: string }[] = [
  {
    icon: Radar,
    title: "盯緊熱門航線",
    english: "Always-on route watching",
    body: "持續監控台北出發的熱門航線（東京、首爾），自動抓最低票價。",
  },
  {
    icon: BellRing,
    title: "達標自動通知",
    english: "Target-price email alerts",
    body: "低於你設定的目標價，就寄 email 提醒你，附上立即訂購連結。",
  },
  {
    icon: CalendarX2,
    title: "隨時取消",
    english: "Cancel anytime",
    body: "月訂閱制，不想用隨時停，沒有綁約。",
  },
];

const primaryButton =
  "inline-flex shrink-0 items-center justify-center rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-opacity hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden";

function Index() {
  const user = useAuthUser();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-20 border-b border-border bg-background/70 backdrop-blur-md">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4">
          <Link to="/" className="min-w-0">
            <BrandName />
          </Link>
          {user ? (
            <Link to="/app" className={primaryButton}>
              Dashboard / 儀表板
            </Link>
          ) : (
            <Link to="/auth" className={primaryButton}>
              Sign in / 登入
            </Link>
          )}
        </div>
      </header>

      <main className="flex-1">
        <section className="bg-aurora">
          <div className="mx-auto w-full max-w-4xl px-5 pt-20 pb-24 text-center sm:pt-28 sm:pb-32">
            <div className="animate-fade-up">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground">
                <span className="size-2 rounded-full bg-success" aria-hidden="true" />
                機票降價通知 · 台北出發
              </p>
              <h1 className="mt-7 text-5xl leading-[1.05] font-extrabold tracking-tight text-brand-gradient sm:text-7xl">
                Flight Price Notifier
              </h1>
              <p className="mt-7 text-2xl font-semibold text-balance text-foreground sm:text-3xl">
                設定航線與目標價，機票降價就通知你
              </p>
              <p className="mx-auto mt-4 max-w-xl text-base text-balance text-muted-foreground sm:text-lg">
                Set a route and a target price — we email you when the fare drops.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="features-heading" className="mx-auto w-full max-w-6xl px-5 pb-24">
          <Reveal>
            <h2
              id="features-heading"
              className="text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              不用天天刷票價
            </h2>
            <p className="mt-3 text-center text-muted-foreground">
              We watch the fares, so you don't have to.
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {FEATURES.map((feature, index) => (
              <li key={feature.english}>
                <Reveal delay={index * 120} className="h-full">
                  <article className="h-full rounded-2xl border border-border bg-card/70 p-7 transition-colors hover:border-primary/60">
                    <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent text-primary-glow">
                      <feature.icon className="size-6" />
                    </span>
                    <h3 className="mt-6 text-xl font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-1 text-sm font-medium text-primary-glow">{feature.english}</p>
                    <p className="mt-4 leading-relaxed text-muted-foreground">{feature.body}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto w-full max-w-6xl px-5 py-8 text-center text-sm text-muted-foreground">
          © 2026 Flight Price Notifier
        </div>
      </footer>
    </div>
  );
}
