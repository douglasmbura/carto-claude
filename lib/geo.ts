// Approximate country centroids for globe placement.
// Extend this table as you onboard more countries from your playlists.
// Source pattern: ISO 3166-1 alpha-2 code -> { name, lat, lng }

export const COUNTRY_CENTROIDS: Record<string, { name: string; lat: number; lng: number }> = {
  US: { name: 'United States', lat: 39.8, lng: -98.5 },
  GB: { name: 'United Kingdom', lat: 54.0, lng: -2.6 },
  FR: { name: 'France', lat: 46.6, lng: 2.5 },
  DE: { name: 'Germany', lat: 51.1, lng: 10.4 },
  IT: { name: 'Italy', lat: 42.8, lng: 12.6 },
  ES: { name: 'Spain', lat: 40.3, lng: -3.7 },
  PT: { name: 'Portugal', lat: 39.5, lng: -8.0 },
  BR: { name: 'Brazil', lat: -10.8, lng: -52.9 },
  MX: { name: 'Mexico', lat: 23.6, lng: -102.5 },
  AR: { name: 'Argentina', lat: -35.4, lng: -65.2 },
  JP: { name: 'Japan', lat: 36.2, lng: 138.3 },
  KR: { name: 'South Korea', lat: 36.5, lng: 127.9 },
  CN: { name: 'China', lat: 35.9, lng: 104.2 },
  IN: { name: 'India', lat: 21.0, lng: 78.0 },
  AU: { name: 'Australia', lat: -25.3, lng: 133.8 },
  NG: { name: 'Nigeria', lat: 9.1, lng: 8.7 },
  ZA: { name: 'South Africa', lat: -29.0, lng: 24.0 },
  EG: { name: 'Egypt', lat: 26.8, lng: 30.8 },
  TR: { name: 'Turkey', lat: 39.0, lng: 35.2 },
  RU: { name: 'Russia', lat: 61.5, lng: 105.3 },
  PL: { name: 'Poland', lat: 51.9, lng: 19.1 },
  NL: { name: 'Netherlands', lat: 52.1, lng: 5.3 },
  SE: { name: 'Sweden', lat: 60.1, lng: 18.6 },
  GR: { name: 'Greece', lat: 39.1, lng: 21.8 },
  TH: { name: 'Thailand', lat: 15.9, lng: 100.9 },
  PH: { name: 'Philippines', lat: 12.9, lng: 121.8 },
  ID: { name: 'Indonesia', lat: -0.8, lng: 113.9 },
  CA: { name: 'Canada', lat: 56.1, lng: -106.3 },
};

export function getCountryInfo(code: string) {
  const upper = code.toUpperCase();
  return (
    COUNTRY_CENTROIDS[upper] ?? { name: code, lat: 0, lng: 0 }
  );
}

export function slugifyCountry(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
