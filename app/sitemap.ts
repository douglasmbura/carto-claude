import { MetadataRoute } from 'next';
import { getAllChannels, getCountryGroups } from '@/lib/channels';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [channels, countries] = await Promise.all([getAllChannels(), getCountryGroups()]);
  const base = 'https://cartotv.com';

  const channelEntries = channels.map((c) => ({
    url: `${base}/channel/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'hourly' as const,
  }));

  const countryEntries = countries.map((c) => ({
    url: `${base}/country/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
  }));

  return [
    { url: base, lastModified: new Date(), changeFrequency: 'daily' },
    ...countryEntries,
    ...channelEntries,
  ];
}
