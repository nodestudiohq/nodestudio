import type { Metadata } from "next";
import { SITE } from "./constants";

/** Per-page metadata with canonical, Open Graph and Twitter fields. */
export function pageMetadata(opts: { title: string; description: string; path: string }): Metadata {
  const url = `${SITE.url}${opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: SITE.name,
      title: opts.title,
      description: opts.description,
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}
