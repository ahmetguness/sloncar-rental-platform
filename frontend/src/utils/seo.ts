import type { Metadata } from 'next';

function isPublicHttps(url: URL) {
  return url.protocol === 'https:' && url.hostname.includes('.') &&
    !/^[\d.]+$/.test(url.hostname) && !/\.(localhost|local|test|invalid)\.?$/.test(url.hostname);
}

const configuredSite = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const origin = new URL(configuredSite || 'https://yamanfilo.com');
if (!isPublicHttps(origin)) {
  throw new Error('NEXT_PUBLIC_SITE_URL must use a public HTTPS hostname');
}

export const siteUrl = origin.origin;
export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;

export function publicImageUrl(image: string): string | undefined {
  if (!image.trim() || !URL.canParse(image, siteUrl)) return undefined;
  const url = new URL(image, siteUrl);
  return isPublicHttps(url) ? url.href : undefined;
}

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image?: { url: string; alt: string },
): Metadata {
  const brandedTitle = title + ' | Yaman Filo';
  const imageUrl = image && publicImageUrl(image.url);
  const socialImage = imageUrl && image
    ? { url: imageUrl, alt: image.alt }
    : {
        url: absoluteUrl('/og-image.jpg'),
        alt: 'Yaman Filo',
        width: 4203,
        height: 2119,
      };

  return {
    title: { absolute: brandedTitle },
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: 'website',
      siteName: 'Yaman Filo',
      locale: 'tr_TR',
      title: brandedTitle,
      description,
      url: absoluteUrl(path),
      images: [socialImage],
    },
    twitter: { card: 'summary_large_image', title: brandedTitle, description, images: [socialImage] },
  };
}
