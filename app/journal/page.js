import Link from 'next/link';
import { PageIntro } from '../../components/Editorial';
import { testimonials, profile } from '../content';

export const metadata = {
  title: 'Journal',
  description: 'Personal reflections, thoughts, and stories by Rezza Fahlevi.',
  alternates: { canonical: '/journal' },
};

export default function JournalPage() {
  return (
    <main className="page-shell">
      <PageIntro eyebrow="A place for the in-between" title={<>Notes from<br /><em>along the way.</em></>} description="Reflections, ideas, and stories about the things that shape how I work and live." number="05" />
      <section className="page-section journal-archive">
        <article className="journal-lead">
          <p className="eyebrow">Personal writing archive</p>
          <h2>Thoughts take shape<br />when we make room for them.</h2>
          <p>My earlier personal writing lives on my WordPress blog. This journal is a new home for reflections and stories as they find their way here.</p>
          <a className="button button-dark" href={profile.blog} target="_blank" rel="noreferrer">Visit the writing archive <span aria-hidden="true">↗</span></a>
        </article>
        <div className="journal-side-note">
          <p className="eyebrow">What I return to</p>
          <ul>
            <li>Technology and the people it serves</li>
            <li>Leadership, learning, and community</li>
            <li>Change, meaning, and everyday stories</li>
          </ul>
          <blockquote>“{testimonials[2].quote}”</blockquote>
          <p className="quote-credit">{testimonials[2].name} <span>— {testimonials[2].role}</span></p>
        </div>
      </section>
      <section className="journal-empty">
        <span className="eyebrow">The next entry</span>
        <p>Some stories are still being written.</p>
      </section>
      <div className="page-end-link"><Link className="text-link" href="/writing">Explore articles & research ↗</Link></div>
    </main>
  );
}
