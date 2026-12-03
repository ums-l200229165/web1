import Link from 'next/link';
import { PageIntro, SectionHeading } from '../../components/Editorial';
import { projects, testimonials, organizations } from '../content';

export const metadata = {
  title: 'Experience',
  description: 'Professional, internship, and organizational experience of Rezza Fahlevi.',
  alternates: { canonical: '/experience' },
};

export default function ExperiencePage() {
  const internship = projects.find((project) => project.id === 'cakrawala-solo');

  return (
    <main className="page-shell">
      <PageIntro eyebrow="Work, service & leadership" title={<>Learning by<br /><em>showing up.</em></>} description="Experience across technology, public service, student leadership, and community organizations." number="04" />
      <section className="page-section work-history">
        <SectionHeading eyebrow="Work & internship" title="Putting ideas to work" />
        <article className="work-entry">
          <div className="work-entry-date"><span>Internship</span></div>
          <div className="work-entry-copy">
            <p className="eyebrow">ATR/BPN Kota Surakarta</p>
            <h2>{internship.role}</h2>
            <p>{internship.description}</p>
            <p className="work-entry-project">Project: <Link href="/projects">CakrawalaSolo ↗</Link></p>
          </div>
        </article>
      </section>

      <section className="page-section leadership-section">
        <SectionHeading eyebrow="Service & leadership" title="Organizations & roles" />
        <div className="timeline">
          {organizations.map((item, index) => (
            <article className="timeline-entry" key={item.title}>
              <div className="timeline-count">0{index + 1}</div>
              <div><h3>{item.title}</h3><p className="timeline-period">{item.period}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section testimonial-section">
        <SectionHeading eyebrow="In good company" title="Words from collaborators" />
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <figure className="testimonial-card" key={item.name}>
              <blockquote>“{item.quote}”</blockquote>
              <figcaption>{item.name}<span>{item.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
