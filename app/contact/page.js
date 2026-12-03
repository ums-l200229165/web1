import ContactForm from '../../components/ContactForm';
import { PageIntro } from '../../components/Editorial';
import { profile } from '../content';

export const metadata = {
  title: 'Contact',
  description: 'Contact Rezza Fahlevi by email or social media.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <main className="page-shell contact-page">
      <PageIntro eyebrow="Have a question or an idea?" title={<>Let&apos;s make<br /><em>something matter.</em></>} description="I’m open to conversations, collaborations, and opportunities. Drop me a line." number="07" />
      <section className="page-section contact-layout">
        <div className="contact-intro">
          <p className="eyebrow">Find me elsewhere</p>
          <h2>Good things start with a hello.</h2>
          <p>I usually respond within 24 hours. I look forward to hearing from you.</p>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}><span>Email</span><span>{profile.email} ↗</span></a>
            <a href={profile.instagram} target="_blank" rel="noreferrer"><span>Instagram</span><span>@rezzafa_ ↗</span></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><span>rezzafa ↗</span></a>
            <a href={profile.blog} target="_blank" rel="noreferrer"><span>Personal blog</span><span>WordPress ↗</span></a>
          </div>
          <p className="contact-location">{profile.location}</p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
