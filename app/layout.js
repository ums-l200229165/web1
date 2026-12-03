import './globals.css';
import Navbar from '../components/Navbar';
import SiteFooter from '../components/SiteFooter';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://rezzafahlevi.my.id'),
  title: {
    default: 'Rezza Fahlevi — Portfolio & Digital Journal',
    template: '%s — Rezza Fahlevi',
  },
  description: 'The portfolio and digital journal of Rezza Fahlevi, a technology enthusiast, digital creator, and writer in Surakarta, Indonesia.',
  icons: {
    icon: [{ url: '/logo-r.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    title: 'Rezza Fahlevi — Portfolio & Digital Journal',
    description: 'Technology, writing, and the communities in between.',
    type: 'website',
    images: [{ url: '/rezza.jpg', width: 1200, height: 630, alt: 'Rezza Fahlevi' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rezza Fahlevi — Portfolio & Digital Journal',
    description: 'Technology, writing, and the communities in between.',
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
