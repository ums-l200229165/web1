import Image from 'next/image';
import Link from 'next/link';
import { PageIntro } from '../../components/Editorial';
import { interests, profile, skills } from '../content';

export const metadata = {
  title: 'About',
  description: 'Profile, skills, interests, and CV of Rezza Fahlevi.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <main className="page-shell">
      <PageIntro eyebrow="The person behind the work" title={<>A little about<br /><em>who I am.</em></>} description="Technology enthusiast, digital creator, and writer based in Surakarta, Indonesia." number="01" />
      <section className="about-profile">
        <div className="about-photo">
          <Image src="/rezza.jpg" alt="Rezza Fahlevi" fill sizes="(max-width: 760px) 100vw, 40vw" priority />
        </div>
        <div className="about-story">
          <p className="eyebrow">A considered introduction</p>
          <h2>Hi, I&apos;m Rezza.</h2>
          <p>I am a technology enthusiast, digital creator, and writer who is passionate about innovation, leadership, and impactful communication.</p>
          <p>My journey combines technology development, organizational experience, creative media, and writing as tools to create meaningful contributions for society. I have worked on websites, digital platforms, and educational applications, and I enjoy bringing people together around ideas that can make a difference.</p>
          <p>I believe technology and creativity should work together to solve real problems and create positive impact on society.</p>
          <p className="about-location">{profile.location}</p>
          <a className="button button-dark" href={profile.cv} download>Download my CV <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className="page-section about-skills">
        <div className="section-heading">
          <div><p className="eyebrow">What I bring</p><h2>Skills & tools</h2></div>
        </div>
        <div className="skill-grid">
          {skills.map((group) => (
            <article className="skill-card" key={group.category}>
              <span className="eyebrow">{group.category}</span>
              <ul>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section interest-section">
        <div className="interest-heading"><p className="eyebrow">Always curious about</p><h2>Interests that<br /><em>keep me moving.</em></h2></div>
        <ul className="interest-list">{interests.map((interest, index) => <li key={interest}><span>0{index + 1}</span>{interest}</li>)}</ul>
      </section>
      <div className="page-end-link"><Link className="text-link" href="/experience">Take a look at my experience ↗</Link></div>
    </main>
  );
}
