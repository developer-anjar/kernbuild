import { useEffect } from 'react';
import { getSeoMetadata } from './metadata';

interface SeoHeadProps {
  pathname: string;
}

function updateMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.content = content;
}

export function SeoHead({ pathname }: SeoHeadProps) {
  useEffect(() => {
    const metadata = getSeoMetadata(pathname);
    document.title = metadata.title;

    updateMeta('name', 'description', metadata.description);
    updateMeta('name', 'robots', metadata.robots);
    updateMeta('property', 'og:title', metadata.title);
    updateMeta('property', 'og:description', metadata.description);
    updateMeta('property', 'og:type', metadata.openGraphType);
    updateMeta('property', 'og:url', metadata.canonicalUrl);
    updateMeta('property', 'og:image', metadata.imageUrl);
    updateMeta('property', 'og:image:alt', `${metadata.title} — KernBuild`);
    updateMeta('property', 'og:image:width', '1200');
    updateMeta('property', 'og:image:height', '630');
    updateMeta('property', 'og:image:type', 'image/png');
    updateMeta('name', 'twitter:card', 'summary_large_image');
    updateMeta('name', 'twitter:url', metadata.canonicalUrl);
    updateMeta('name', 'twitter:title', metadata.title);
    updateMeta('name', 'twitter:description', metadata.description);
    updateMeta('name', 'twitter:image', metadata.imageUrl);
    updateMeta('name', 'twitter:image:alt', `${metadata.title} — KernBuild`);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = metadata.canonicalUrl;

    const structuredData = document.getElementById('seo-jsonld');
    if (structuredData) {
      structuredData.textContent = JSON.stringify(metadata.structuredData).replace(/</g, '\\u003c');
    }
  }, [pathname]);

  return null;
}
