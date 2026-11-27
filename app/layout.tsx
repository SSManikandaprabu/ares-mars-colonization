import type { Metadata, Viewport } from 'next';
import { Anton, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { GrainOverlay } from '@/components/GrainOverlay';
import { Cursor } from '@/components/Cursor';
import { BRAND } from '@/content/copy';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ares-colonization.vercel.app'),
  title: BRAND.metaTitle,
  description: BRAND.metaDescription,
  authors: [{ name: 'Mani' }],
  keywords: ['Mars', 'Colonization', 'ARES', 'Interplanetary', 'Spacecraft', 'Awwwards'],
  openGraph: {
    title: BRAND.metaTitle,
    description: BRAND.metaDescription,
    url: 'https://ares-colonization.vercel.app',
    siteName: 'ARES Expeditions',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/video/clip-1-poster.jpg',
        width: 1280,
        height: 720,
        alt: 'ARES Mars Colonization Mission',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: BRAND.metaTitle,
    description: BRAND.metaDescription,
    images: ['/video/clip-1-poster.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${jetbrainsMono.variable} bg-void selection:bg-mars-orange selection:text-void`}
    >
      <body className="relative bg-void text-bone min-h-screen overflow-x-hidden cursor-default antialiased">
        {/* Subtle animated film grain & vignette */}
        <GrainOverlay />
        
        {/* Cinematic custom cursor */}
        <Cursor />

        {/* Master App Content */}
        <main className="relative w-full">{children}</main>
      </body>
    </html>
  );
}
