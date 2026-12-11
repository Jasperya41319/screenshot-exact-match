import { useEffect } from "react";

export type PageMetaTag =
  { title: string } | { name: string; content: string } | { property: string; content: string };

/**
 * Sets the page title and meta tags while the page is shown, and restores the
 * previous values when it leaves. Pass a module-level constant so the effect runs once.
 */
export function usePageMeta(tags: readonly PageMetaTag[]) {
  useEffect(() => {
    const restores: (() => void)[] = [];
    for (const tag of tags) {
      if ("title" in tag) {
        const previous = document.title;
        document.title = tag.title;
        restores.push(() => {
          document.title = previous;
        });
        continue;
      }
      const [attribute, key] = "name" in tag ? ["name", tag.name] : ["property", tag.property];
      const existing = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (existing) {
        const previous = existing.content;
        existing.content = tag.content;
        restores.push(() => {
          existing.content = previous;
        });
      } else {
        const created = document.createElement("meta");
        created.setAttribute(attribute, key);
        created.content = tag.content;
        document.head.append(created);
        restores.push(() => created.remove());
      }
    }
    return () => {
      for (const restore of restores.reverse()) restore();
    };
  }, [tags]);
}
