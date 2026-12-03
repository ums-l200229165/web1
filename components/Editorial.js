import Image from 'next/image';

export function PageIntro({ eyebrow, title, description, number }) {
  return (
    <header className="page-intro">
      <div className="page-intro-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {description && <p className="page-intro-description">{description}</p>}
      </div>
      {number && <span className="page-number" aria-hidden="true">{number}</span>}
    </header>
  );
}

export function SectionHeading({ eyebrow, title, href, linkLabel = 'Explore all' }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {href && <a className="text-link" href={href}>{linkLabel}<span aria-hidden="true"> ↗</span></a>}
    </div>
  );
}

export function ArrowLink({ href, children, className = '' }) {
  return <a className={`text-link ${className}`} href={href}>{children}<span aria-hidden="true"> ↗</span></a>;
}

export function ProjectCard({ project, index = 0, showDetails = false }) {
  return (
    <article className={`project-card reveal reveal-delay-${(index % 3) + 1}`}>
      <a className="project-image-link" href={project.url || '/projects'} aria-label={`View ${project.title}`}>
        <div className="project-image">
          <Image src={project.image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
        </div>
      </a>
      <div className="project-card-copy">
        <div className="card-meta"><span>{project.subtitle}</span><span>{project.status}</span></div>
        <h3><a href={project.url || '/projects'}>{project.title}</a></h3>
        <p>{project.description}</p>
        <div className="tag-list">{project.tech.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
        {project.impact && <p className="project-impact">{project.impact}</p>}
        {showDetails && (
          <details className="project-details">
            <summary>Role & contributions</summary>
            <p><strong>Role:</strong> {project.role}</p>
            <ul>{project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul>
          </details>
        )}
      </div>
    </article>
  );
}

export function OutletCard({ outlet, index = 0 }) {
  return (
    <a className={`outlet-card reveal reveal-delay-${(index % 3) + 1}`} href={outlet.href} target="_blank" rel="noreferrer">
      <div className="card-meta"><span>{outlet.descriptor}</span><span aria-hidden="true">↗</span></div>
      <h3>{outlet.name}</h3>
      <p>{outlet.description}</p>
      <span className="text-link">{outlet.action}<span aria-hidden="true"> ↗</span></span>
    </a>
  );
}

export function PublicationCard({ publication, index = 0 }) {
  const contents = (
    <>
      <div className="publication-image">
        <Image src={publication.image} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" />
      </div>
      <div className="publication-copy">
        <p className="eyebrow">{publication.journal}</p>
        <h3>{publication.title}</h3>
        {publication.subtitle && <p>{publication.subtitle}</p>}
        {publication.description && <p>{publication.description}</p>}
        <p className="publication-details">{publication.authors}{publication.authors && ' · '}{publication.details}</p>
        {publication.issued && <p className="publication-details">{publication.issued}</p>}
        {publication.doi && <p className="publication-details">DOI: {publication.doi.replace('https://doi.org/', '')}</p>}
        <span className="text-link">{publication.doi ? 'View journal article' : 'Read publication'}<span aria-hidden="true"> ↗</span></span>
      </div>
    </>
  );

  return publication.href || publication.doi ? (
    <a
      className={`publication-card reveal reveal-delay-${(index % 3) + 1}`}
      href={publication.doi || publication.href}
      target="_blank"
      rel="noreferrer"
    >
      {contents}
    </a>
  ) : <article className="publication-card">{contents}</article>;
}
