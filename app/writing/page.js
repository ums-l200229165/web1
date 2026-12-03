import Image from 'next/image';
import { OutletCard, PageIntro, PublicationCard } from '../../components/Editorial';
import { book, publications, writingOutlets } from '../content';

export const metadata = {
  title: 'Writing',
  description: 'Articles, media columns, books, and research publications by Rezza Fahlevi.',
  alternates: { canonical: '/writing' },
};

export default function WritingPage() {
  return (
    <main className="page-shell">
      <PageIntro eyebrow="Words, ideas & research" title={<>Writing that<br /><em>stays curious.</em></>} description="Articles and columns for digital media, research publications, and a book shaped by reflection." number="02" />
      <section className="page-section writing-outlets">
        <div className="section-heading"><div><p className="eyebrow">Articles & columns</p><h2>Across the page</h2></div></div>
        <div className="outlet-grid">{writingOutlets.map((outlet, index) => <OutletCard key={outlet.name} outlet={outlet} index={index} />)}</div>
      </section>

      <section className="page-section research-section">
        <div className="section-heading"><div><p className="eyebrow">Research & publications</p><h2>Work in print</h2></div></div>
        <div className="publication-grid">
          {publications.map((publication, index) => <PublicationCard key={publication.title} publication={publication} index={index} />)}
        </div>
        <p className="source-note">The English title above follows the publisher’s article page. Original title: “{publications[0].originalTitle}.”</p>
      </section>

      <section className="page-section book-section">
        <div className="book-cover">
          <Image src={book.image} alt={`Cover of ${book.title}`} fill sizes="(max-width: 760px) 75vw, 32vw" />
        </div>
        <div className="book-copy">
          <p className="eyebrow">A book</p>
          <h2>{book.title}</h2>
          <p>{book.description}</p>
          <dl className="book-details">
            <div><dt>Form</dt><dd>{book.type}</dd></div>
            <div><dt>Themes</dt><dd>{book.themes}</dd></div>
            <div><dt>ISBN</dt><dd>{book.isbn}</dd></div>
          </dl>
          <p className="book-note">Original work</p>
        </div>
      </section>
    </main>
  );
}
