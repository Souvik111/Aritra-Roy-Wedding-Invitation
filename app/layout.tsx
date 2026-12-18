import type { Metadata, Viewport } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import localFont from 'next/font/local';
import { invitation } from '../config/invitation';
import './globals.css';

const heading = localFont({
  src: [
    { path: './fonts/cormorant-garamond.woff2', weight: '400 600', style: 'normal' },
    { path: './fonts/cormorant-garamond-italic.woff2', weight: '400 600', style: 'italic' },
  ],
  variable: '--heading',
});
const body = localFont({ src: './fonts/dm-sans.woff2', weight: '100 1000', variable: '--body' });
const script = localFont({ src: './fonts/great-vibes.woff2', weight: '400', variable: '--script', preload: false });
const bengali = localFont({ src: './fonts/noto-serif-bengali.woff2', weight: '100 900', variable: '--bengali', adjustFontFallback: false });
const title = invitation.names.display + ' | Engagement Invitation';

export const metadata: Metadata = {
  metadataBase: invitation.canonical ? new URL(invitation.canonical) : undefined,
  title, description: invitation.copy.description,
  alternates: invitation.canonical ? { canonical: invitation.canonical } : undefined,
  robots: { index: false, follow: false },
  openGraph: { title, description: invitation.copy.description, type: 'website', url: invitation.canonical },
  twitter: { card: 'summary_large_image', title, description: invitation.copy.description },
};
export const viewport: Viewport = { themeColor: invitation.palette.paper };

export default function Layout({ children }: { children: ReactNode }) {
  const palette = Object.fromEntries(Object.entries(invitation.palette).map(([key, value]) => ['--' + key, value]));
  return <html lang="en" className={`${heading.variable} ${body.variable} ${script.variable} ${bengali.variable}`} style={palette as CSSProperties}><body>{children}</body></html>;
}
