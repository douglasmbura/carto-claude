import Link from 'next/link';
import GlobeExperience from '@/components/GlobeExperience';
import { getAllChannels, getCountryGroups } from '@/lib/channels';

export default async function HomePage() {
  const [countries, channels] = await Promise.all([getCountryGroups(), getAllChannels()]);

  return (
    <main className="relative min-h-screen chart-grid-bg">
      <header className="px-6 pt-8 text-center sm:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-brass">
          Live · Worldwide · Charted
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">CartoTV</h1>
        <p className="mx-auto mt-3 max-w-xl font-body text-sm text-fog-dim sm:text-base">
          Spin the globe. Pick a coordinate. Watch what&apos;s broadcasting there right now.
        </p>
      </header>

      <section aria-label="Interactive globe" className="pt-4">
        <GlobeExperience countries={countries} channels={channels} />
      </section>

      {/* Crawlable index — search engines and no-JS visitors get the full
          country/channel directory here, independent of the WebGL globe. */}
      <section aria-label="Browse by country" className="mx-auto max-w-5xl px-6 pb-24 pt-16 sm:px-10">
        <h2 className="font-display text-2xl text-brass-bright">Browse by country</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {countries.map((country) => (
            <li key={country.slug}>
              <Link
                href={`/country/${country.slug}`}
                className="block rounded border border-chart-line px-4 py-3 font-body text-sm hover:border-brass hover:text-brass-bright"
              >
                {country.name}
                <span className="ml-2 font-mono text-xs text-fog-dim">{country.channelCount}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
