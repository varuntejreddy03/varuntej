// Root layout — Space Grotesk display headings, Plus Jakarta Sans body, JetBrains Mono metrics & code.
import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import '../cursor.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['500', '600', '700'],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://varuntej.in'),
  title: 'Varun Tej Reddy — Full Stack Developer',
  description:
    'Portfolio of Varun Tej Reddy Nallavelli, Full Stack Developer in Hyderabad. Live client websites and web platforms including FlyMeds, Drive Shine, and WayBond.',
  alternates: {
    canonical: 'https://varuntej.in',
  },
  openGraph: {
    title: 'Varun Tej Reddy — Full Stack Developer',
    description:
      'Production websites and web platforms built and deployed end-to-end for real businesses.',
    url: 'https://varuntej.in',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Varun Tej Reddy — Full Stack Developer',
    description:
      'Production websites and web platforms built and deployed end-to-end for real businesses.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="canonical" href="https://varuntej.in" />
      </head>
      <body className="bg-paper font-sans text-ink-soft antialiased selection:bg-primary selection:text-white">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
