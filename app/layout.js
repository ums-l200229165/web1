import './globals.css';
import Navbar from '../components/Navbar';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: 'Rezza Fahlevi | Portofolio',
  description: 'Web Portofolio Rezza Fahlevi',
  icons: {
    icon: [
      { url: '/logo-r.svg', type: 'image/svg+xml' },
    ],
  },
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
        <Analytics />
      </body>
    </html>
  );
}
