import { PageIntro } from '../../components/Editorial';

export const metadata = {
  title: 'Running',
  description: 'A personal running journal, training log, events, stories, and photo gallery.',
  alternates: { canonical: '/running' },
};

export default function RunningPage() {
  return (
    <main className="page-shell running-page">
      <PageIntro eyebrow="Miles, moments & the long way round" title={<>Finding my<br /><em>own pace.</em></>} description="A dedicated space for runs, races, small milestones, and the stories gathered along the way." number="06" />
      <section className="running-note">
        <span className="running-mark" aria-hidden="true">↗</span>
        <div><p className="eyebrow">A journal in the making</p><p>I&apos;m getting this space ready. My running log, event notes, stories, and photographs will find their place here soon.</p></div>
      </section>
      <section className="page-section running-log">
        <div className="section-heading"><div><p className="eyebrow">The miles</p><h2>Running log</h2></div></div>
        <div className="running-table" role="table" aria-label="Running log">
          <div className="running-table-head" role="row"><span role="columnheader">Date</span><span role="columnheader">Route / event</span><span role="columnheader">Distance</span><span role="columnheader">Notes</span></div>
          <p className="running-empty">No runs logged yet.</p>
        </div>
      </section>
      <section className="page-section running-events">
        <div className="section-heading"><div><p className="eyebrow">On the calendar</p><h2>Events & milestones</h2></div></div>
        <div className="running-placeholder"><span>01</span><p>Race days and milestones will appear here.</p></div>
      </section>
      <section className="page-section running-stories">
        <div className="section-heading"><div><p className="eyebrow">The stories between steps</p><h2>Run notes</h2></div></div>
        <div className="running-placeholder"><span>02</span><p>Personal stories and reflections from the road, coming soon.</p></div>
      </section>
      <section className="page-section running-gallery">
        <div className="section-heading"><div><p className="eyebrow">Out there</p><h2>Photo gallery</h2></div></div>
        <div className="photo-placeholders" aria-label="Running photo gallery placeholders">
          {[1, 2, 3].map((item) => <div className={`photo-placeholder photo-placeholder-${item}`} key={item}><span>Photo {String(item).padStart(2, '0')}</span></div>)}
        </div>
        <p className="gallery-caption">Personal photos will be added here.</p>
      </section>
    </main>
  );
}
