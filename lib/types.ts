export interface Channel {
  slug: string;
  name: string;
  countrySlug: string;
  country: string;
  lat: number;
  lng: number;
  language: string;
  genre: string;
  streamUrl: string;
  logoUrl?: string;
  description?: string;
}

export interface CountryGroup {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  channelCount: number;
}
