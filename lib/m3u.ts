import { Channel } from './types';
import { getCountryInfo, slugifyCountry } from './geo';

/**
 * Parses raw M3U/M3U8 playlist text (the #EXTM3U format used by IPTV
 * aggregators) into normalized Channel records.
 *
 * Expected entry shape:
 *   #EXTINF:-1 tvg-id="..." tvg-country="US" group-title="News",Channel Name
 *   https://example.com/stream.m3u8
 */
export function parseM3U(raw: string, sourceLabel = 'unknown'): Channel[] {
  const lines = raw.split('\n').map((l) => l.trim()).filter(Boolean);
  const channels: Channel[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.startsWith('#EXTINF')) continue;

    const streamUrl = lines[i + 1];
    if (!streamUrl || streamUrl.startsWith('#')) continue;

    const name = line.split(',').pop()?.trim() || 'Unknown Channel';
    const countryMatch = line.match(/tvg-country="([^"]*)"/i);
    const groupMatch = line.match(/group-title="([^"]*)"/i);
    const logoMatch = line.match(/tvg-logo="([^"]*)"/i);
    const langMatch = line.match(/tvg-language="([^"]*)"/i);

    const countryCode = (countryMatch?.[1] || 'XX').split(';')[0];
    const countryInfo = getCountryInfo(countryCode);

    channels.push({
      slug: slugify(`${name}-${countryCode}`),
      name,
      countrySlug: slugifyCountry(countryInfo.name),
      country: countryInfo.name,
      lat: countryInfo.lat,
      lng: countryInfo.lng,
      language: langMatch?.[1] || 'Unknown',
      genre: groupMatch?.[1] || 'General',
      streamUrl,
      logoUrl: logoMatch?.[1],
      description: `Watch ${name} live from ${countryInfo.name}, streaming via ${sourceLabel}.`,
    });
  }

  return dedupe(channels);
}

function dedupe(channels: Channel[]): Channel[] {
  const seen = new Set<string>();
  return channels.filter((c) => {
    if (seen.has(c.slug)) return false;
    seen.add(c.slug);
    return true;
  });
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Fetches one or more playlist sources and merges them into a single
 * channel catalog. Call this from a cached/ISR data layer (see
 * lib/channels.ts) — never directly from a client component.
 */
export async function fetchAndParsePlaylists(sourceUrls: string[]): Promise<Channel[]> {
  const results = await Promise.all(
    sourceUrls.map(async (url) => {
      try {
        const res = await fetch(url, { next: { revalidate: 3600 } });
        if (!res.ok) return [];
        const text = await res.text();
        return parseM3U(text, new URL(url).hostname);
      } catch {
        return [];
      }
    })
  );
  return dedupe(results.flat());
}
