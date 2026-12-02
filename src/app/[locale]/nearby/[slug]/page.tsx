import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import NearbyGuide from '@/components/NearbyGuide';
import { getNearbyCopy, getPlaceName, getPlacePath, nearbyPlaces } from '@/content/nearby';
import labels from '@/content/nearby/labels';
import { getAlternateLanguageLinks, getLocalePath, siteConfig } from '@/i18n/config';
import { routing } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return nearbyPlaces.map(({ slug }) => ({ slug }));
}

async function resolvePage(params: Props['params']) {
  const { locale, slug } = await params;
  const place = nearbyPlaces.find((entry) => entry.slug === slug);
  if (!place || !hasLocale(routing.locales, locale)) notFound();
  return { locale, place };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, place } = await resolvePage(params);
  const path = getPlacePath(place.slug);
  const canonical = `${siteConfig.baseUrl}${getLocalePath(locale, path)}`;
  const name = getPlaceName(place, locale);
  const title = `${name} · ${labels[locale].guide}`;
  const photoUrl = place.photo ? new URL(place.photo.url, siteConfig.baseUrl).href : undefined;
  const description = getNearbyCopy(place.slug, locale).history;

  return {
    title,
    description,
    alternates: { canonical, languages: getAlternateLanguageLinks(path) },
    openGraph: {
      title, description, url: canonical, type: 'article',
      ...(photoUrl ? { images: [{ url: photoUrl, alt: name }] } : {}),
    },
    twitter: {
      card: photoUrl ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(photoUrl ? { images: [photoUrl] } : {}),
    },
  };
}

export default async function NearbyPlacePage({ params }: Props) {
  const { locale, place } = await resolvePage(params);
  setRequestLocale(locale);
  return <NearbyGuide locale={locale} place={place} />;
}
