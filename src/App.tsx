
import { useState } from 'react';
import './App.css';

import Home from './pages/home';
import About from './pages/about';
import Contact from './pages/contact';
import Cv from './pages/cv';
import Folio from './pages/folio';

import caticon from './assets/morrisicon.svg';

type Page = 'home' | 'about' | 'contact' | 'cv' | 'folio';

function App() {

  const [activePage, setActivePage] = useState<Page>('home');

  const pages = {
    home: <Home setActivePage={setActivePage} />,
    about: <About />,
    cv: <Cv />,
    folio: <Folio setActivePage={setActivePage} />,
    contact: <Contact />
  };

  return (
    <div className="site">

      <header className="site-header">

        <div className="container header-inner">

          <button className="logo-image" onClick={() => setActivePage('home')}>
             <img src={caticon} alt="Save That Cat"  />
          </button>

          <div className="logo">
             Save That Cat
          </div>

          <nav className="main-nav">

            <button onClick={() => setActivePage('home')}>
              Home
            </button>

            <button onClick={() => setActivePage('cv')}>
              CV
            </button>

            <button onClick={() => setActivePage('folio')}>
              Folio
            </button>

            <button onClick={() => setActivePage('contact')}>
              Contact
            </button>

          </nav>

        </div>

      </header>

      <main className="site-content">
        <div className="container">
          {pages[activePage]}
        </div>

      </main>

      <footer className="site-footer">

        <div className="container">
          <p>© 2026 Simon Mealing Buzolich - Powered by REACT, TypeScript, GSAP, SVG, community, humanity and heart.</p>
        </div>

      </footer>

    </div>
  );
}

export default App;
