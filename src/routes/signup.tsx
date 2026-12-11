import { AuthForm } from "@/components/AuthForm";
import { usePageMeta, type PageMetaTag } from "@/hooks/usePageMeta";

const META: PageMetaTag[] = [
  { title: "註冊 Sign up — Flight Price Notifier" },
  { name: "description", content: "建立 Flight Price Notifier 帳號，機票降價就通知你。" },
  { property: "og:title", content: "註冊 Sign up — Flight Price Notifier" },
  { property: "og:description", content: "建立 Flight Price Notifier 帳號，機票降價就通知你。" },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary" },
];

export function SignUpPage() {
  usePageMeta(META);
  return <AuthForm mode="signup" />;
}
