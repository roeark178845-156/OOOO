import { useEffect } from "react";
import { BreadcrumbItem, buildBreadcrumbSchema } from "../seoConfig";

interface PageHeadProps {
  title: string;
  description: string;
  canonical: string;
  keywords?: string;
  breadcrumbs?: BreadcrumbItem[];
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function setMetaTag(attrName: "name" | "property", attrValue: string, content: string) {
  let meta = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attrName, attrValue);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

export default function PageHead({
  title,
  description,
  canonical,
  keywords,
  breadcrumbs,
  jsonLd,
}: PageHeadProps) {
  useEffect(() => {
    document.title = title;
    setMetaTag("name", "title", title);
    setMetaTag("name", "description", description);
    if (keywords) {
      setMetaTag("name", "keywords", keywords);
    }
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:url", canonical);
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonical);

    // Clear previous route-level JSON-LD scripts to prevent duplicates
    document.querySelectorAll('script[data-route-schema="true"]').forEach((el) => el.remove());

    const schemas: Record<string, unknown>[] = [];
    if (breadcrumbs && breadcrumbs.length > 0) {
      schemas.push(buildBreadcrumbSchema(breadcrumbs));
    }
    if (jsonLd) {
      if (Array.isArray(jsonLd)) {
        schemas.push(...jsonLd);
      } else {
        schemas.push(jsonLd);
      }
    }

    const appended: HTMLScriptElement[] = [];
    for (const schema of schemas) {
      const script = document.createElement("script");
      script.setAttribute("type", "application/ld+json");
      script.setAttribute("data-route-schema", "true");
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
      appended.push(script);
    }

    return () => {
      appended.forEach((script) => script.remove());
    };
  }, [title, description, canonical, keywords, breadcrumbs, jsonLd]);

  return null;
}
