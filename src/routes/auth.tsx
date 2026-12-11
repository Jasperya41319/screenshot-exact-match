import { AuthForm } from "@/components/AuthForm";
import { usePageMeta, type PageMetaTag } from "@/hooks/usePageMeta";

const META: PageMetaTag[] = [
  { title: "登入 Sign in — Flight Price Notifier" },
  { name: "description", content: "登入 Flight Price Notifier，查看你的機票降價通知。" },
  { property: "og:title", content: "登入 Sign in — Flight Price Notifier" },
  { property: "og:description", content: "登入 Flight Price Notifier，查看你的機票降價通知。" },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary" },
];

export function SignInPage() {
  usePageMeta(META);
  return <AuthForm mode="signin" />;
}
