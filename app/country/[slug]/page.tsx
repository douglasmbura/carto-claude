import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getChannelsByCountry, getCountryGroups } from '@/lib/channels';

export const revalidate = 3600;

export async function generateStaticParams() {
  const countries = await getCountryGroups();
  return countries.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const channels = await getChannelsByCountry(params.slug);
  if (channels.length === 0) return {};
  const countryName = channels[0].country;
  return {
    title: `Watch Live TV from ${countryName}`,
    description: `Stream ${channels.length} live television channel${
      channels.length === 1 ? '' : 's'
    } from ${countryName} on CartoTV — no downloads, just press play.`,
  };
}

export default async function CountryPage({ params }: { params: { slug: string } }) {
  const channels = await getChannelsByCountry(params.slug);
  if (channels.length === 0) notFound();

  const countryName = channels[0].country;

  return (
    <main className="min-h-screen px-6 py-12 sm:px-10">
      <p className="font-mono text-xs uppercase tracking-widest text-brass">
        <Link href="/">← Back to the globe</Link>
      </p>
      <h1 className="mt-3 font-display text-4xl">{countryName}</h1>
      <p className="mt-2 font-body text-sm text-fog-dim">
        {channels.length} channel{channels.length === 1 ? '' : 's'} broadcasting live
      </p>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {channels.map((channel) => (
          <li key={channel.slug}>
            <Link
              href={`/channel/${channel.slug}`}
              className="block rounded border border-chart-line px-5 py-4 hover:border-brass"
            >
              <p className="font-body font-medium">{channel.name}</p>
              <p className="mt-1 font-mono text-xs text-fog-dim">
                {channel.genre} · {channel.language}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
