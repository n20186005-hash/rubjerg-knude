import type { AppLocale } from '@/i18n/config';
import placesJson from './places.json';
import names from './names.json';
import hjorring from './hjorring.json';
import south from './south.json';
import hirtshals from './hirtshals.json';
import tversted from './tversted.json';
import da from './da.json';
import de from './de.json';
import en from './en.json';
import nl from './nl.json';
import zh from './zh.json';

export const nearbyPath = '/nearby';
export const nearbyReviewed = '2026-12-02';

export const areaNames = {
  rubjerg: 'Rubjerg · Lønstrup',
  loekken: 'Løkken · Børglum',
  hjoerring: 'Hjørring',
  hirtshals: 'Hirtshals · Tornby',
  tversted: 'Tversted · Uggerby · Mosbjerg',
} as const;

const chineseAreaNames: Record<keyof typeof areaNames, string> = {
  rubjerg: '鲁比约 · 隆斯特鲁普',
  loekken: '洛肯 · 伯尔卢姆',
  hjoerring: '约灵',
  hirtshals: '希茨海尔斯 · 托恩比',
  tversted: '特韦斯泰兹 · 乌格比 · 莫斯比约',
};

export function getAreaName(group: keyof typeof areaNames, locale: AppLocale) {
  return locale === 'zh' ? chineseAreaNames[group] : areaNames[group];
}

const areaMapTargets: Record<keyof typeof areaNames, string> = {
  rubjerg: 'Lønstrup, Hjørring, Denmark',
  loekken: 'Løkken, Hjørring, Denmark',
  hjoerring: 'Hjørring, Denmark',
  hirtshals: 'Hirtshals, Hjørring, Denmark',
  tversted: 'Tversted, Hjørring, Denmark',
};

export const managers = {
  agency: { name: 'Naturstyrelsen', url: 'https://naturstyrelsen.dk/kontakt-os-lokalt/vendsyssel' },
  'skallerup-parish': { name: 'Skallerup–Vennebjerg–Mårup Pastorat', url: 'https://www.svmpastorat.dk/' },
  abbey: { name: 'Børglum Kloster', url: 'https://www.boerglumkloster.dk/' },
  art: { name: 'Vendsyssel Kunstmuseum', url: 'https://vkm.dk/' },
  history: { name: 'Vendsyssel Historiske Museum', url: 'https://vhm.dk/museerne/' },
  'bindslev-elvaerk': { name: 'Bindslev Gl. Elværk', url: 'https://www.bindslevglel.dk/main/Default.htm' },
  'sct-hans-parish': { name: 'Hjørring Bykirker', url: 'https://www.hjorringbykirker.dk/sct-hans-kirke' },
  'bagterp-municipality': { name: 'Hjørring Kommune', url: 'https://www.visitdenmark.dk/danmark/explore/bagterp-plantage-hjoerring-gdk640460' },
  'sct-olai-parish': { name: 'Hjørring Bykirker', url: 'https://www.hjorringbykirker.dk/sct-olai-kirke' },
  'hirtshals-parish': { name: 'Hirtshals Sogn', url: 'https://www.hirtshalssogn.dk/om-sogn-og-kirker/kirkerne/hirtshals-kirke' },
  'tolne-pavilion': { name: 'Foreningen Tolne Skovpavillon', url: 'https://tolneskovpavillon.dk/foreningen/' },
  'hellehoej-municipality': { name: 'Hjørring Kommune', url: 'https://udinaturen.dk/facilitet/udsigtspunkt/?id=631B6112-B046-11E8-85B9-0242AC120015' },
  'odden-collection': { name: 'Fonden Victor Petersens Willumsen-samling', url: 'https://www.jfwillumsenodden.dk/' },
  'noerlev-municipality': { name: 'Hjørring Kommune', url: 'https://udinaturen.dk/facilitet/badested/?id=BD0B9034-BF2E-11E7-BABC-0242AC120015' },
  'christiansgave-municipality': { name: 'Hjørring Kommune', url: 'https://udinaturen.dk/facilitet/rekreative-naturomr%C3%A5der/?id=26994F86-A392-11EC-9E60-062AD32497BD' },
  'horne-parish': { name: 'Horne og Asdal Pastorat', url: 'https://www.asdalkirke.dk/om-kirkerne/horne-kirke' },
  'aasted-frederikshavn': { name: 'Frederikshavn Kommune', url: 'https://natur.frederikshavn.dk/besoeg-naturen/udvalgte-naturperler/aasted-aadal' },
  'frederikshavn-nature': { name: 'Frederikshavn Kommune', url: 'https://natur.frederikshavn.dk/besoeg-naturen/skove/skovene/katsig-bakker' },
  'asdal-parish': { name: 'Horne og Asdal Pastorat', url: 'https://www.asdalkirke.dk/om-kirkerne/asdal-kirke' },
  'tornby-parish': { name: 'Tornby og Vidstrup Sogne', url: 'https://www.tornby-vidstrup-sogne.dk/kirker-og-garde/tornby-kirkes-historie' },
  'knuds-kilde-municipality': { name: 'Hjørring Kommune', url: 'https://udinaturen.dk/facilitet/rekreative-naturomr%C3%A5der/?id=26963AF8-A392-11EC-9E38-062AD32497BD' },
  'tversted-parish': { name: 'Tversted og Uggerby Sogne', url: 'https://www.tversted-uggerby.dk/kirker-og-kirkegarde/tversted-kirke' },
  'uggerby-parish': { name: 'Tversted og Uggerby Sogne', url: 'https://www.tversted-uggerby.dk/kirker-og-kirkegarde/uggerby-kirke' },
  'tornby-bjerg-municipality': { name: 'Hjørring Kommune', url: 'https://udinaturen.dk/facilitet/udsigtspunkt/?id=631B8502-B046-11E8-85B9-0242AC120015' },
  'vidstrup-parish': { name: 'Tornby og Vidstrup Sogne', url: 'https://www.tornby-vidstrup-sogne.dk/kirker-og-garde/vidstrup-kirkes-historie' },
  'bindslev-parish': { name: 'Bindslev-Sørig Pastorat', url: 'https://www.bindslev-soerig-kirker.dk/kirker/bindslev-kirke' },
  'soerig-parish': { name: 'Bindslev-Sørig Pastorat', url: 'https://www.bindslev-soerig-kirker.dk/kirker/sorig-kirke' },
  'sindal-astrup-parish': { name: 'Sindal-Astrup Pastorat', url: 'https://www.sindal-sogn.dk/kirker-og-kirkegaarde/sindal-gl-kirke' },
  'glashuset-vange': { name: 'Glashuset Lønstrup', url: 'https://www.vangeglas.dk/' },
  'action-house': { name: 'Action House', url: 'https://actionhouse.dk/kontakt/' },
  'kjul-municipality': { name: 'Hjørring Kommune', url: 'https://udinaturen.dk/facilitet/badested/?id=BD0B0290-BF2E-11E7-BABC-0242AC120015' },
  'hjoerring-kommune': { name: 'Hjørring Kommune', url: 'https://udinaturen.dk/facilitet/rekreative-naturomr%C3%A5der/?id=26861E02-A392-11EC-9DE6-062AD32497BD' },
  'hjoerring-parish': { name: 'Hjørring Bykirker', url: 'https://www.hjorringbykirker.dk/sct-catharina-kirke' },
  'loekken-miniby': { name: 'Foreningen Løkken Miniby', url: 'https://www.loekkenminiby.dk/' },
  'loekken-museum': { name: 'Løkken Museum', url: 'https://www.loekkenmuseum.dk/' },
  'fyr-foundation': { name: 'Hirtshals Fyr Fond', url: 'https://www.proff.dk/firma/hirtshals-fyr-fond/hirtshals/historiske-steder-og-bygninger/0IP2NDI10NY' },
  'tornby-institution': { name: 'Tornby Gamle Købmandsgård', url: 'https://tornby.info/vi-tilbyder/oplevelser-et-besoeg-vaerd/tornby-gl-koebmandsgaard-og-sognearkiv/' },
  oceanarium: { name: 'Nordsøen Oceanarium', url: 'https://nordsoenoceanarium.dk/' },
} as const;

type Photo = {
  url: string;
  source: string;
  author: string;
  license?: string;
  licenseUrl?: string;
};

export type NearbyPlace = {
  slug: string;
  group: keyof typeof areaNames;
  name: string;
  locality: string;
  kind: 'nature' | 'beach' | 'museum' | 'heritage';
  manager: keyof typeof managers | null;
  sources: string[];
  photo?: Photo | null;
  mapQuery?: string;
};

type PlaceCopy = {
  history: string;
  visit: string;
  access: string;
  photoTip: string;
  faq: { q: string; a: string }[];
};

export const nearbyPlaces = placesJson as NearbyPlace[];
const copy: Record<AppLocale, Record<string, PlaceCopy>> = { da, de, en, nl, zh };

type VisitDetails = {
  highlights: string[];
  route: string[];
};

const visitDetails: Partial<Record<string, Record<AppLocale, VisitDetails>>> = { ...south, ...hjorring, ...hirtshals, ...tversted };

export function getNearbyVisitDetails(slug: string, locale: AppLocale) {
  return visitDetails[slug]?.[locale];
}

const translatedNames: Record<string, Record<Exclude<AppLocale, 'da'>, string>> = names;

export function getPlaceName(place: NearbyPlace, locale: AppLocale) {
  return locale === 'da' ? place.name : translatedNames[place.slug][locale];
}

export function getNearbyCopy(slug: string, locale: AppLocale) {
  return copy[locale][slug];
}

export function getPlacePath(slug: string) {
  return `${nearbyPath}/${slug}`;
}

export function getPlaceMap(place: NearbyPlace) {
  const query = place.mapQuery ?? `${place.name}, ${place.locality}, Denmark`;
  return {
    place: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
    area: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(areaMapTargets[place.group])}`,
    embed: `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=13&output=embed`,
  };
}
