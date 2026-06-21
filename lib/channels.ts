import { Channel, CountryGroup } from './types';
import { fetchAndParsePlaylists } from './m3u';
import sampleChannels from '@/data/sample-channels.json';

// Add your real playlist sources here once you're ready to go live.
// Keep this list short and vetted — see the licensing note in the README
// before pointing this at a public aggregator's full catalog.
const PLAYLIST_SOURCES: string[] = [
  // 'https://example.com/playlists/global.m3u',
];

export async function getAllChannels(): Promise<Channel[]> {
  if (PLAYLIST_SOURCES.length === 0) {
    return sampleChannels as Channel[];
  }
  const live = await fetchAndParsePlaylists(PLAYLIST_SOURCES);
  return live.length > 0 ? live : (sampleChannels as Channel[]);
}

export async function getChannelBySlug(slug: string): Promise<Channel | undefined> {
  const channels = await getAllChannels();
  return channels.find((c) => c.slug === slug);
}

export async function getChannelsByCountry(countrySlug: string): Promise<Channel[]> {
  const channels = await getAllChannels();
  return channels.filter((c) => c.countrySlug === countrySlug);
}

export async function getCountryGroups(): Promise<CountryGroup[]> {
  const channels = await getAllChannels();
  const map = new Map<string, CountryGroup>();

  for (const c of channels) {
    const existing = map.get(c.countrySlug);
    if (existing) {
      existing.channelCount += 1;
    } else {
      map.set(c.countrySlug, {
        slug: c.countrySlug,
        name: c.country,
        lat: c.lat,
        lng: c.lng,
        channelCount: 1,
      });
    }
  }

  return Array.from(map.values());
}
