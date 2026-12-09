
import { useState } from 'react';
import DisplayDemo from './displayDemo';

function EdmBuilderCaseStudy() {
  const [edmExpanded, setedmExpanded] = useState(false);

  return (
    <>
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
    </>
  );
}

export default EdmBuilderCaseStudy;
