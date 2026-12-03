import Image from 'next/image';
import Link from 'next/link';
import { ArrowLink, ProjectCard, PublicationCard, SectionHeading } from '../components/Editorial';
import { profile, projects, publications, testimonials } from './content';

export default function HomePage() {
  return (
    <main>
      <section className="home-hero">
        <Image className="hero-texture" src="/bahan.jpg" alt="" fill priority sizes="100vw" />
        <div className="hero-wash" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" />Independent portfolio & digital journal</p>
            <h1>Making things<br />that <em>mean</em> something.</h1>
            <p className="hero-description">
              I&apos;m Rezza Fahlevi — a technology enthusiast, digital creator, and writer exploring how ideas become useful things for people and communities.
            </p>
            <div className="hero-actions">
              <Link className="button button-dark" href="/projects">Explore my work <span aria-hidden="true">↗</span></Link>
              <Link className="text-link" href="/about">A little about me <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="hero-caption"><span>01 — 08</span><span>Surakarta, Indonesia</span></div>
          </div>
          <div className="hero-portrait">
            <div className="portrait-frame">
              <Image src="/rezza.jpg" alt="Portrait of Rezza Fahlevi" fill priority sizes="(max-width: 760px) 72vw, 35vw" />
            </div>
            <span className="portrait-note">Curious by nature.<br />Grounded in people.</span>
          </div>
        </div>
      </section>

      <section className="page-section intro-section">
        <div className="intro-label"><span className="eyebrow">A note on my work</span></div>
        <div className="intro-copy">
          <p className="editorial-lede">I bring together <em>technology, thoughtful communication, and community</em> to make useful digital experiences and share ideas that matter.</p>
          <Link className="text-link" href="/about">More about Rezza <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="page-section work-section">
        <SectionHeading eyebrow="Selected work" title="A few things I’ve made" href="/projects" />
        <div className="project-grid">
          {projects.slice(0, 3).map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
        </div>
      </section>

      <section className="feature-publication">
        <div className="feature-publication-inner">
          <div>
            <p className="eyebrow">Fresh from the journal</p>
            <h2>Research into more thoughtful decisions.</h2>
            <p>A web-based recommendation system for selecting the Central Java IPM Regional Conference formatur team.</p>
            <ArrowLink href={publications[0].doi}>Read the research</ArrowLink>
          </div>
          <div className="feature-publication-meta">
            <span>Jurnal Informatika Terpadu</span>
            <span>Vol. 12, Issue 2 · 2026</span>
            <span>Rezza Fahlevi & Azizah Fatmawati</span>
          </div>
        </div>
      </section>

      <section className="page-section notes-section">
        <SectionHeading eyebrow="Beyond the screen" title="A life in progress" href="/running" linkLabel="Visit the running journal" />
        <div className="notes-grid">
          <Link href="/journal" className="note-tile">
            <span className="eyebrow">The journal</span>
            <span className="note-tile-title">Small thoughts, gathered along the way.</span>
            <span className="text-link">Read my journal ↗</span>
          </Link>
          <Link href="/running" className="note-tile note-tile-accent">
            <span className="eyebrow">The running log</span>
            <span className="note-tile-title">Room for miles, moments, and stories still to come.</span>
            <span className="text-link">Step inside ↗</span>
          </Link>
        </div>
      </section>

      <section className="quote-section">
        <p className="eyebrow">A kind word</p>
        <blockquote>“{testimonials[0].quote}”</blockquote>
        <p className="quote-credit">{testimonials[0].name} <span>— {testimonials[0].role}</span></p>
      </section>

      <section className="page-section home-publication">
        <SectionHeading eyebrow="Selected reading" title="Ideas in print" href="/writing" linkLabel="All writing & publications" />
        <div className="publication-grid">
          <PublicationCard publication={publications[0]} />
        </div>
        <p className="visually-hidden">{profile.name} — portfolio and digital journal.</p>
      </section>
    </main>
  );
}
