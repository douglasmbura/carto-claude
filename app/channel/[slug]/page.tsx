import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Player from '@/components/Player';
import { getAllChannels, getChannelBySlug } from '@/lib/channels';

export const revalidate = 3600;

export async function generateStaticParams() {
  const channels = await getAllChannels();
  return channels.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const channel = await getChannelBySlug(params.slug);
  if (!channel) return {};
  return {
    title: `${channel.name} — Watch Live from ${channel.country}`,
    description: channel.description,
    openGraph: {
      title: `${channel.name} — Live`,
      description: channel.description,
      images: channel.logoUrl ? [channel.logoUrl] : undefined,
    },
  };
}

export default async function ChannelPage({ params }: { params: { slug: string } }) {
  const channel = await getChannelBySlug(params.slug);
  if (!channel) notFound();

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BroadcastEvent',
    name: channel.name,
    isLiveBroadcast: true,
    broadcastOfEvent: {
      '@type': 'Event',
      name: channel.name,
      location: { '@type': 'Place', name: channel.country },
    },
  };

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-12 sm:px-10">
      <p className="font-mono text-xs uppercase tracking-widest text-brass">
        <Link href={`/country/${channel.countrySlug}`}>← {channel.country}</Link>
      </p>
      <h1 className="mt-3 font-display text-3xl sm:text-4xl">{channel.name}</h1>
      <p className="mt-1 font-mono text-xs uppercase tracking-widest text-fog-dim">
        {channel.genre} · {channel.language} · {channel.country}
      </p>

      <div className="mt-6">
        <Player streamUrl={channel.streamUrl} channelName={channel.name} />
      </div>

      {channel.description && (
        <p className="mt-6 font-body text-sm text-fog-dim">{channel.description}</p>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </main>
  );
}
