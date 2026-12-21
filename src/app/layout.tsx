import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Instrument_Serif } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400', '500', '600'],
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
  weight: '400',
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://shashidharbiradar.dev'),
  title: 'Shashidhar Biradar | Site Reliability Engineer',
  description: 'Portfolio of Shashidhar Biradar, Site Reliability Engineer specializing in cloud infrastructure, Kubernetes, Docker, CI/CD, monitoring and observability.',
  keywords: ['Site Reliability Engineer', 'SRE', 'Cloud Infrastructure', 'Kubernetes', 'Docker', 'CI/CD', 'Monitoring', 'Observability', 'AWS', 'Azure', 'Terraform', 'Prometheus', 'Grafana'],
  authors: [{ name: 'Shashidhar Biradar' }],
  creator: 'Shashidhar Biradar',
  publisher: 'Shashidhar Biradar',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://shashidharbiradar.dev',
    title: 'Shashidhar Biradar | Site Reliability Engineer',
    description: 'Portfolio of Shashidhar Biradar, Site Reliability Engineer specializing in cloud infrastructure, Kubernetes, Docker, CI/CD, monitoring and observability.',
    siteName: 'Shashidhar Biradar Portfolio',
    images: [
      {
        url: '/images/profile.jpg',
        width: 1200,
        height: 630,
        alt: 'Shashidhar Biradar - Site Reliability Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shashidhar Biradar | Site Reliability Engineer',
    description: 'Portfolio of Shashidhar Biradar, Site Reliability Engineer specializing in cloud infrastructure, Kubernetes, Docker, CI/CD, monitoring and observability.',
    images: ['/images/profile.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: '#17191C',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon.svg" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased">
        {children}
      </body>
    </html>
  );
}