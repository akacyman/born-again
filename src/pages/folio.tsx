
import '../styles/folio.css';
import DisplayDemo from '../components/displayDemo';

import { useState } from 'react';

type HomeProps = {
  setActivePage: (page: 'home' | 'about' | 'contact' | 'cv' | 'folio') => void;
};

function Folio({ setActivePage }: HomeProps) {
  const [adxExpanded, setadxExpanded] = useState(false);
  const [edmExpanded, setedmExpanded] = useState(false);
  const [figmaGsapExpanded, setfigmaGsapExpanded] = useState(false);

  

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


      <hr />
        <div className={adxExpanded ? 'case-study-content adxExpanded' : 'case-study-content collapsed'}>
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

        <button className="readMoreBttn" onClick={() => setadxExpanded(!adxExpanded)}>
          {adxExpanded ? 'Show less' : 'Read more'}
        </button>
        <hr />
        <div className={edmExpanded ? 'case-study-content edm-builder edmExpanded' : 'case-study-content edm-builder collapsed'}>
          <h2>EDM-BUILDER</h2>
          <p>A Node.js project that uses structured JSON data, components, helpers and MJML to produce bulletproof, email-ready HTML that's ready for preview and dispatch.</p>
          <h4>The aims of this project are:</h4>
          <ol>
            <li>Automate repetitive production tasks using JSON data, components and helpers via Node.js.</li>
            <li>Produce bulletproof, email-ready HTML.</li>
            <li>Enable rapid previews for feedback and approval loops.</li>
            <li>Automate dispatch by uploading images to an AWS S3 bucket and updating image src paths.</li>
          </ol>
          <p>I've learned the hard way not to underestimate the complexity of custom-coded EDMs.</p>
          <p>The biggest challenge is getting EDMs to render consistently across the many different email clients.</p>
          <p>I'll be posting this Node.js project to my GitHub account in the near future.</p>
          <h4>Below is sample preview of EDM</h4>
                <iframe
        src='/edm/sample/preview.html'
        title="edm-builder preview"
        width="100%"
        height="1200"
        frameBorder="0"
        scrolling="yes"
      />
        </div>

        <button className="readMoreBttn" onClick={() => setedmExpanded(!edmExpanded)}>
        {edmExpanded ? 'Show less' : 'Read more'}
        </button>

        <hr />

        <div className={figmaGsapExpanded ? 'case-study-content figmaGsap-builder figmaGsapExpanded' : 'case-study-content figmaGsap-builder collapsed'}>
          <h2>FIGMA-GSAP-BANNER-BUILDER</h2>
          <p>A Figma plugin that enables you to export Figma frames as display banners, then write your own GSAP code to animate them. The UI provides a live preview of the banner, with animations updated as you edit your code.</p>
          <p>This means you can design in Figma and focus on the GSAP animation.</p>
          <h4>Below is sample output</h4>
        

          <div className="display-banners-container">
          <DisplayDemo src="/banners/TBA0450/TBA0450_Desalination_160x600_ClickTag.html" width={160} height={600}/>
          <DisplayDemo src="/banners/TBA0450/TBA0450_Desalination_300x600_ClickTag.html" width={300} height={600}/>
          <DisplayDemo src="/banners/TBA0450/TBA0450_Desalination_300x250_ClickTag.html" width={300} height={250}/>
          <DisplayDemo src="/banners/TBA0450/TBA0450_Desalination_320x480_ClickTag.html" width={320} height={480}/>
          <DisplayDemo src="/banners/TBA0450/TBA0450_Desalination_320x50_ClickTag.html" width={320} height={50}/>
          </div>
        </div> 

        <button className="readMoreBttn" onClick={() => setfigmaGsapExpanded(!figmaGsapExpanded)}>
        {figmaGsapExpanded ? 'Show less' : 'Read more'}
        </button>

      </article>
    </section>
  );
}

export default Folio;
