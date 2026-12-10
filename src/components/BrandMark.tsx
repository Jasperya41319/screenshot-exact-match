import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-gradient shadow-glow",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="size-full">
        <path
          d="M49 15 13 29.5l13 5 5 13L49 15Zm-23 19.5L40 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-primary-foreground"
        />
      </svg>
    </span>
  );
}

export function BrandName() {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <BrandMark />
      <span className="truncate text-base font-semibold tracking-tight text-foreground">
        Flight Price Notifier
      </span>
    </span>
  );
}
