import Link from 'next/link';
import { navigation, profile } from '../app/content';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Link className="wordmark" href="/">
              <span className="wordmark-mark">R.</span>
              <span>Rezza Fahlevi</span>
            </Link>
            <p>Technology, writing, and the communities in between.</p>
          </div>
          <div className="footer-navigation">
            {navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
          </div>
          <div className="footer-socials">
            <a href={`mailto:${profile.email}`}>Email ↗</a>
            <a href={profile.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={profile.blog} target="_blank" rel="noreferrer">WordPress ↗</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Rezza Fahlevi</span>
          <span>{profile.location}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
