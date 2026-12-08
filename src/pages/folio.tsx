
import '../styles/folio.css';
import DisplayDemo from '../components/displayDemo';

import { useState } from 'react';

type HomeProps = {
  setActivePage: (page: 'home' | 'about' | 'contact' | 'cv' | 'folio') => void;
};

function Folio({ setActivePage }: HomeProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="page folio-page">
      <article className="folio">
        <h1>Work</h1>

        <p>This page is work in progress.  I will continue to add examples.</p>

        <p>
          Please{' '}
          <a
            href="#"
            onClick={(event) => {
              event.preventDefault();
              setActivePage('contact');
            }}
          >
            contact me
          </a>{' '}
          if you want to see specific examples.
        </p>



        <div className={expanded ? 'case-study-content expanded' : 'case-study-content collapsed'}>
          <h2>AdX – Dynamic display banner application</h2>

          <p>A custom application for the rapid, scalable production of display banners, balancing brand consistency, creative flexibility and production speed.</p>
<h4>Sample export</h4>
          <div className="display-banners-container">
          <DisplayDemo src="/banners/HOP0015_Choice_Control_Accumulation_300x250/index.html" width={300} height={250}/>
          <DisplayDemo src="/banners/HOP0015_Choice_Control_Accumulation_300x600/index.html" width={300} height={600}/>
          <DisplayDemo src="/banners/HOP0015_Choice_Control_Accumulation_160x600/index.html" width={160} height={600}/>

    </div>

          <h4>The challenge</h4>

          <p>Our Dynamic Display workflow used HTML5 templates populated by Google Sheets, with creative assets managed through DoubleClick Studio.</p>

          <p>Complex client brand guidelines and creative requirements made templates difficult to manage. Even minor changes required spreadsheet edits and repeated Studio transformations to preview results.</p>

          <p>Supporting multiple banner formats and advertising platforms also meant rebuilding or adapting creative, undermining the speed Dynamic Display was intended to deliver.</p>

          <h4>Solution 1 – Developer Duck</h4>

          <p>To address these frustrations, I quickly developed a prototype using PHP, JSON and HTML5.</p>

          <p>Informally named "Developer Duck", it provided an interactive banner preview with immediate visual feedback. Users could edit creative without relying on spreadsheets and repeated Studio transformations.</p>

          <p>Completed banners could be exported for DoubleClick Studio, ClickTag and Flashtalking, with support for additional formats.</p>

          <h4>Solution 2 – AdX</h4>

          <p>Recognising its potential, management supported the development of the prototype into "AdX", a dedicated business application for creating, previewing and approving dynamic display banners.</p>

          <p>Built with HTML5, Handlebars, Node.js and TypeScript, AdX evolved the original concept into a scalable creative production workflow.</p>

          <h4>The outcome</h4>

          <p>AdX replaced a cumbersome spreadsheet-driven process with a purpose-built application that improved the way designers and developers created and managed dynamic display campaigns.</p>
        </div>

        <button className="readMoreBttn" onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show less' : 'Read more'}
        </button>
      </article>
    </section>
  );
}

export default Folio;
