import '../styles/folio.css';
import AdxCaseStudy from '../components/AdxCaseStudy';
import EdmBuilderCaseStudy from '../components/EdmBuilderCaseStudy';
import FigmaGsapCaseStudy from '../components/FigmaGsapCaseStudy';
import { useState } from 'react';

type HomeProps = {
  setActivePage: (page: 'home' | 'about' | 'contact' | 'cv' | 'folio') => void;
};

function Folio({ setActivePage }: HomeProps) {

  // Selected technology filter
  // const [selectedTag, setSelectedTag] = useState('View all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Case study data
  const caseStudies = [
    {
      id: 'adx',
      tags: ['HTML5', 'PHP', 'JSON', 'Node.js', 'TypeScript', 'JavaScript', 'Handlebars', 'Banners'],
      component: <AdxCaseStudy />
    },
    {
      id: 'edm-builder',
      tags: ['HTML5', 'Node.js', 'JavaScript', 'MJML', 'JSON', 'AWS', 'EDM'],
      component: <EdmBuilderCaseStudy />
    },
    {
      id: 'figma-gsap',
      tags: ['HTML5', 'Figma', 'TypeScript', 'JavaScript', 'Node.js', 'GSAP', 'Banners'],
      component: <FigmaGsapCaseStudy />
    }
  ];

  // Create a unique list of tags from all case studies
  const allTags = [
    'View all',
    ...new Set(caseStudies.flatMap(study => study.tags))
  ];


  // Filter case studies by selected tag
  const filteredStudies = selectedTags.length === 0
    ? caseStudies
    : caseStudies.filter(study =>
        selectedTags.every(tag => study.tags.includes(tag))
      );

  return (
    <section className="page folio-page">
      <article className="folio">
        <h1>Work</h1>
        <p>This page is work in progress.  I will continue to add examples.</p>
        <p>
          Please{' '}
          <a href="#" onClick={(event) => { event.preventDefault(); setActivePage('contact');}}>
            contact me
          </a>{' '}
          if you want to see specific examples.
        </p>
        <hr />
        <p><b>Filter</b> – Select tags to view matching examples. All selected tags must match (AND Logic).</p>
        <nav className="folio-filters" aria-label="Filter work by technology">
          {allTags.map(tag => (
          <button
            key={tag}
            className={
              tag === 'View all'
                ? selectedTags.length === 0 ? 'filter-bttn active' : 'filter-bttn inactive'
                : selectedTags.includes(tag) ? 'filter-bttn active' : 'filter-bttn inactive'
            }
            onClick={() => {
              if (tag === 'View all') {
                setSelectedTags([]);
              } else {
                setSelectedTags(current =>
                  current.includes(tag)
                    ? current.filter(item => item !== tag)
                    : [...current, tag]
                );
              }
            }}
          >
            {tag}
          </button>
          ))}
        </nav>

        {/* Filtered case studies */}
        {filteredStudies.map(study => (
          <div key={study.id}>
            <hr />
            {study.component}
          </div>
        ))}
      </article>
    </section>
  );
}

export default Folio;
