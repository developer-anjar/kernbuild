import { PROJECTS_DATA, getProjectBySlug } from '../../features/projects/data/projects';

export const SITE_URL = 'https://kernbuild.vercel.app';
export const SOCIAL_IMAGE_URL = `${SITE_URL}/social-preview.png`;

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  imageUrl: string;
  openGraphType: 'website' | 'article';
  robots: string;
  structuredData: Record<string, unknown> | Record<string, unknown>[];
}

const pageMetadata = {
  '/': {
    title: 'KernBuild | Custom Software & Digital Product Studio',
    description: 'KernBuild designs and develops custom software, web applications, and AI-powered products for ambitious businesses and startups.',
    openGraphType: 'website' as const,
  },
  '/projects': {
    title: 'Software Projects & Case Studies | KernBuild',
    description: 'Explore KernBuild case studies in custom software, AI-powered applications, business platforms, and responsive web experiences.',
    openGraphType: 'website' as const,
  },
  '/contact': {
    title: 'Contact KernBuild | Start a Digital Project',
    description: 'Tell KernBuild about your software or web project. Our team builds custom digital products, business applications, and AI solutions.',
    openGraphType: 'website' as const,
  },
  '/feedback': {
    title: 'Share Feedback | KernBuild',
    description: 'Share feedback about your experience with KernBuild and help us improve our digital products and services.',
    openGraphType: 'website' as const,
  },
  '/privacy': {
    title: 'Privacy Policy | KernBuild',
    description: 'Read how KernBuild describes the information submitted through this website and how contact and feedback requests are handled.',
    openGraphType: 'website' as const,
  },
  '/terms': {
    title: 'Terms & Conditions | KernBuild',
    description: 'Review the terms for using the KernBuild website and information about project engagements and third-party services.',
    openGraphType: 'website' as const,
  },
};

const organizationId = `${SITE_URL}/#organization`;
const websiteId = `${SITE_URL}/#website`;

function descriptionFor(text: string): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= 160) return normalized;
  return `${normalized.slice(0, 157).trimEnd()}...`;
}

function basePageSchema(title: string, description: string, url: string, type = 'WebPage') {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name: title,
    description,
    url,
    isPartOf: { '@id': websiteId },
    publisher: { '@id': organizationId },
  };
}

function projectSchema(project: (typeof PROJECTS_DATA)[number], url: string) {
  const title = `${project.title} Case Study | KernBuild`;
  const description = descriptionFor(project.shortDescription);
  return [
    basePageSchema(title, description, url),
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description,
      url,
      image: `${SITE_URL}${project.thumbnail}`,
      creator: { '@id': organizationId },
      genre: project.category,
      keywords: project.technologies.join(', '),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
        { '@type': 'ListItem', position: 3, name: project.title, item: url },
      ],
    },
  ];
}

export function getSeoMetadata(pathname: string): SeoMetadata {
  const normalizedPath = pathname === '/' ? '/' : `/${pathname.split('/').filter(Boolean).join('/')}`;
  const projectPath = normalizedPath.match(/^\/projects\/([^/]+)$/);
  const project = projectPath ? getProjectBySlug(decodeURIComponent(projectPath[1])) : undefined;

  if (project) {
    const canonicalUrl = `${SITE_URL}/projects/${project.slug}`;
    const title = `${project.title} Case Study | KernBuild`;
    const description = descriptionFor(project.shortDescription);
    return {
      title,
      description,
      canonicalUrl,
      imageUrl: SOCIAL_IMAGE_URL,
      openGraphType: 'article',
      robots: 'index, follow, max-image-preview:large',
      structuredData: projectSchema(project, canonicalUrl),
    };
  }

  const page = pageMetadata[normalizedPath as keyof typeof pageMetadata];
  if (!page) {
    const title = 'Page Not Found | KernBuild';
    const description = 'The page you requested could not be found. Browse KernBuild software projects or contact our team.';
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;
    return {
      title,
      description,
      canonicalUrl,
      imageUrl: SOCIAL_IMAGE_URL,
      openGraphType: 'website',
      robots: 'noindex, follow',
      structuredData: basePageSchema(title, description, canonicalUrl),
    };
  }

  const canonicalUrl = normalizedPath === '/' ? SITE_URL : `${SITE_URL}${normalizedPath}`;
  let structuredData: SeoMetadata['structuredData'] = basePageSchema(page.title, page.description, canonicalUrl);

  if (normalizedPath === '/') {
    structuredData = [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': organizationId,
        name: 'KernBuild',
        url: SITE_URL,
        logo: `${SITE_URL}/images/kernbuild-wordmark.svg`,
        description: page.description,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': websiteId,
        name: 'KernBuild',
        url: SITE_URL,
        publisher: { '@id': organizationId },
      },
      basePageSchema(page.title, page.description, canonicalUrl),
    ];
  } else if (normalizedPath === '/projects') {
    structuredData = basePageSchema(page.title, page.description, canonicalUrl, 'CollectionPage');
  } else if (normalizedPath === '/contact') {
    structuredData = basePageSchema(page.title, page.description, canonicalUrl, 'ContactPage');
  }

  return {
    ...page,
    canonicalUrl,
    imageUrl: SOCIAL_IMAGE_URL,
    robots: 'index, follow, max-image-preview:large',
    structuredData,
  };
}

export function getSeoPaths(): string[] {
  return [
    ...Object.keys(pageMetadata),
    ...PROJECTS_DATA.map(project => `/projects/${project.slug}`),
  ];
}
