import './globals.css';
import Navbar from '../components/Navbar';
import { Analytics } from "@vercel/analytics/next"

export const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://rezzafahlevi.my.id');
export const metadata = {
  title: 'Rezza Fahlevi | Portofolio',
  description: 'Portofolio digital Rezza Fahlevi – pembuat aplikasi, pengembang platform, dan penulis kreatif dari Surakarta.',
  icons: {
    icon: [
      { url: '/logo-r.svg', type: 'image/svg+xml' },
    ],
  },
  openGraph: {
    title: 'Rezza Fahlevi | Portofolio',
    description: 'Portofolio digital Rezza Fahlevi – pembuat aplikasi, pengembang platform, dan penulis kreatif dari Surakarta.',
    type: 'website',
    images: [
      {
        url: '/rezza.jpg',
        width: 1200,
        height: 630,
        alt: 'Foto Rezza Fahlevi'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rezza Fahlevi | Portofolio',
    description: 'Portofolio digital Rezza Fahlevi – pembuat aplikasi, pengembang platform, dan penulis kreatif dari Surakarta.'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body className="pt-20">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
