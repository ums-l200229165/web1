import Image from 'next/image';
import { PageIntro, ProjectCard } from '../../components/Editorial';
import { gameScreenshots, projects } from '../content';

export const metadata = {
  title: 'Projects',
  description: 'Websites, applications, and technology projects by Rezza Fahlevi.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  const game = projects.find((project) => project.id === 'waste-sorting-game');

  return (
    <main className="page-shell">
      <PageIntro eyebrow="Selected work & experiments" title={<>Built with<br /><em>people in mind.</em></>} description="Websites, applications, and small digital experiences made to solve practical problems and bring ideas to life." number="03" />
      <section className="page-section projects-section">
        <div className="project-grid project-grid-wide">
          {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} showDetails />)}
        </div>
      </section>

      <section className="game-feature">
        <div className="game-copy">
          <p className="eyebrow">An educational game</p>
          <h2>{game.title}</h2>
          <p>{game.description} Players learn to classify plastic, paper, metal, organic, and other waste into the appropriate bins.</p>
          <h3>Learning objectives</h3>
          <ul className="check-list">
            <li>Raise environmental awareness.</li>
            <li>Teach sustainable waste management practices.</li>
            <li>Make learning fun and interactive.</li>
          </ul>
          <div className="game-facts">
            <div><span>Platform</span><strong>Web-based</strong></div>
            <div><span>Audience</span><strong>All ages</strong></div>
            <div><span>Status</span><strong>Active</strong></div>
            <div><span>Difficulty</span><strong>Easy–medium</strong></div>
          </div>
          <a className="button button-dark" href="https://rezzafa.itch.io" target="_blank" rel="noreferrer">Play the game <span aria-hidden="true">↗</span></a>
        </div>
        <div className="game-gallery" aria-label="Waste sorting game screenshots">
          {gameScreenshots.map((screenshot, index) => (
            <div className={`game-gallery-item game-gallery-item-${index + 1}`} key={screenshot.src}>
              <Image src={screenshot.src} alt={screenshot.alt} fill sizes="(max-width: 760px) 45vw, 22vw" />
            </div>
          ))}
          <p className="gallery-caption">Gameplay screenshots & features</p>
        </div>
      </section>
    </main>
  );
}
