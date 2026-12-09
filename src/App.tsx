
import './App.css';
import { HashRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';

import Home from './pages/home';
import About from './pages/about';
import Contact from './pages/contact';
import Cv from './pages/cv';
import Folio from './pages/folio';

import caticon from './assets/morrisicon.svg';

type Page = 'home' | 'about' | 'contact' | 'cv' | 'folio';

function SiteLayout() {
  const navigate = useNavigate();

  // Allows existing components to navigate using page names
  const setActivePage = (page: Page) => {
    navigate(page === 'home' ? '/' : `/${page}`);
  };

  return (
    <div className="site">

      <header className="site-header">
        <div className="container header-inner">

          <button className="logo-image" onClick={() => navigate('/')}>
            <img src={caticon} alt="Save That Cat" />
          </button>

          <div className="logo">
            Save That Cat
          </div>

          <nav className="main-nav">
            <Link className="home" to="/">Home</Link>
            <Link to="/cv">CV</Link>
            <Link to="/folio">Work</Link>
            <Link to="/contact">Contact</Link>
          </nav>

        </div>
      </header>

      <main className="site-content">
        <div className="container">

          <Routes>
            <Route
              path="/"
              element={<Home setActivePage={setActivePage} />}
            />

            <Route path="/about" element={<About />} />
            <Route path="/cv" element={<Cv />} />

            <Route
              path="/folio"
              element={<Folio setActivePage={setActivePage} />}
            />

            <Route path="/contact" element={<Contact />} />

            <Route path="*" element={<Home setActivePage={setActivePage} />} />
          </Routes>

        </div>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>
            © 2026 Simon Mealings Buzolich - Powered by REACT,
            TypeScript, GSAP, SVG, community, humanity and heart.
          </p>
        </div>
      </footer>

    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <SiteLayout />
    </HashRouter>
  );
}

export default App;
