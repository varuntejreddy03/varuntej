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
  title: 'Varun Tej Reddy — Software Engineer | Full Stack, React Native & AI Systems',
  description:
    'Portfolio of Varun Tej Reddy Nallavelli, Full Stack & React Native Software Engineer in Hyderabad. 64 live production deployments across 4 countries, FlyMeds, Drive Shine, WayBond, IRA AI Voice Agent, and MedRAG.',
  alternates: {
    canonical: 'https://varuntej.in',
  },
  openGraph: {
    title: 'Varun Tej Reddy — Full Stack & React Native Software Engineer',
    description:
      'Production web platforms, React Native & Android apps, and real-time AI systems built end-to-end.',
    url: 'https://varuntej.in',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Varun Tej Reddy — Full Stack & React Native Software Engineer',
    description:
      'Production web platforms, React Native & Android apps, and real-time AI systems built end-to-end.',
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
