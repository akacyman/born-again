
import { useState } from 'react';
import DisplayDemo from './displayDemo';

function FigmaGsapCaseStudy() {
  const [figmaGsapExpanded, setfigmaGsapExpanded] = useState(false);

  return (
    <>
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
    </>
  );
}

export default FigmaGsapCaseStudy;
