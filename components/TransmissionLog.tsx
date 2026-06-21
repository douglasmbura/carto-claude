'use client';

import Link from 'next/link';
import type { Channel, CountryGroup } from '@/lib/types';

interface TransmissionLogProps {
  country: CountryGroup | null;
  channels: Channel[];
  onClose: () => void;
}

export default function TransmissionLog({ country, channels, onClose }: TransmissionLogProps) {
  const isOpen = country !== null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-20 transform transition-transform duration-500 ease-out ${
        isOpen ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!isOpen}
    >
      <div className="mx-auto max-w-3xl rounded-t-md border border-brass-dim bg-parchment px-6 pb-6 pt-4 text-chart-deep shadow-2xl sm:px-10">
        <div className="flex items-center justify-between border-b border-brass-dim/40 pb-3">
          <span className="font-mono text-xs uppercase tracking-widest text-chart-deep/60">
            Transmission Log
          </span>
          <button
            onClick={onClose}
            className="font-mono text-xs uppercase tracking-widest text-chart-deep/60 hover:text-brass"
            aria-label="Close transmission log"
          >
            Close ✕
          </button>
        </div>

        {country && (
          <>
            <div className="flex items-baseline justify-between pt-4">
              <h2 className="font-display text-3xl">{country.name}</h2>
              <span className="font-mono text-sm text-chart-deep/60">
                {country.lat.toFixed(1)}°, {country.lng.toFixed(1)}°
              </span>
            </div>
            <p className="font-mono text-xs uppercase tracking-widest text-brass-dim pt-1">
              {channels.length} channel{channels.length === 1 ? '' : 's'} tuned in
            </p>

            <ul className="mt-4 max-h-64 divide-y divide-brass-dim/30 overflow-y-auto">
              {channels.map((channel) => (
                <li key={channel.slug} className="py-3">
                  <Link
                    href={`/channel/${channel.slug}`}
                    className="flex items-center justify-between group"
                  >
                    <div>
                      <p className="font-body font-medium group-hover:text-brass-dim">
                        {channel.name}
                      </p>
                      <p className="font-mono text-xs text-chart-deep/50">
                        {channel.genre} · {channel.language}
                      </p>
                    </div>
                    <span className="font-mono text-xs uppercase tracking-widest text-signal-red">
                      ● live
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
