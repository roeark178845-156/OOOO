import { useEffect } from "react";

interface PageHeadProps {
  title: string;
  description: string;
  canonical: string;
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

export default function PageHead({ title, description, canonical, jsonLd }: PageHeadProps) {
  useEffect(() => {
    document.title = title;
    setMetaTag("name", "title", title);
    setMetaTag("name", "description", description);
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

    const existingRouteSchema = document.querySelector('script[data-route-schema="true"]');
    if (jsonLd) {
      const script = existingRouteSchema || document.createElement("script");
      script.setAttribute("type", "application/ld+json");
      script.setAttribute("data-route-schema", "true");
      script.textContent = JSON.stringify(jsonLd);
      if (!existingRouteSchema) {
        document.head.appendChild(script);
      }
    } else if (existingRouteSchema) {
      existingRouteSchema.remove();
    }

    return () => {
      const routeSchema = document.querySelector('script[data-route-schema="true"]');
      if (routeSchema) {
        routeSchema.remove();
      }
    };
  }, [title, description, canonical, jsonLd]);

  return null;
}
