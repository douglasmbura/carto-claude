'use client';

import { useState } from 'react';
import Globe from './Globe';
import TransmissionLog from './TransmissionLog';
import type { Channel, CountryGroup } from '@/lib/types';

interface GlobeExperienceProps {
  countries: CountryGroup[];
  channels: Channel[];
}

export default function GlobeExperience({ countries, channels }: GlobeExperienceProps) {
  const [selected, setSelected] = useState<CountryGroup | null>(null);

  const channelsForSelected = selected
    ? channels.filter((c) => c.countrySlug === selected.slug)
    : [];

  return (
    <>
      <Globe countries={countries} onSelectCountry={setSelected} />
      <TransmissionLog
        country={selected}
        channels={channelsForSelected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
