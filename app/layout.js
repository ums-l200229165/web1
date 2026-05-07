import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Rezza Fahlevi | Portofolio',
  description: 'Web Portofolio Rezza Fahlevi',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="pt-20">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
