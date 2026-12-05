import type { MetadataRoute } from 'next';
import { absoluteUrl } from '../utils/seo';

export default function robots(): MetadataRoute.Robots {
  const disallowed = ['/api/', '/admin/'];

  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: disallowed },
      { userAgent: 'GPTBot', allow: '/', disallow: disallowed },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: disallowed },
      { userAgent: 'ChatGPT-User', allow: '/', disallow: disallowed },
      { userAgent: 'PerplexityBot', allow: '/', disallow: disallowed },
      { userAgent: 'ClaudeBot', allow: '/', disallow: disallowed },
      { userAgent: 'Google-Extended', allow: '/', disallow: disallowed },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
