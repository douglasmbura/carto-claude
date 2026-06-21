import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://cartotv.com'),
  title: {
    default: 'CartoTV — Live Television, Charted by the World',
    template: '%s | CartoTV',
  },
  description:
    'Spin the globe, tune in. CartoTV charts live television channels from every country onto an interactive globe — pick a coordinate, watch the broadcast.',
  openGraph: {
    type: 'website',
    siteName: 'CartoTV',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
