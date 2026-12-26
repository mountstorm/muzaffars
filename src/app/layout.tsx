import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

// The homepage is static (public/knight/index.html); this only wraps the 404.
export const metadata: Metadata = {
  icons: {
    icon: [
      { url: '/knight/favicon.ico', sizes: 'any' },
      { url: '/knight/favicon.svg', type: 'image/svg+xml' }
    ],
    apple: '/knight/apple-touch-icon.png'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
