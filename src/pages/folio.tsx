import '../styles/folio.css';

type HomeProps = {
  setActivePage: (page: 'home' | 'about' | 'contact' | 'cv' | 'folio') => void;
};

function Folio({ setActivePage }: HomeProps) {
  return (
    <section className="page folio-page">
      <article className="folio">
        <h1>Folio</h1>
        <p>In near future I will populate this page with examples of my work.</p>
        <p>Please <a href="#" onClick={(event) => { event.preventDefault(); setActivePage('contact'); }}>
contact me</a> if you want to see examples.</p>
      </article>
    </section>
  );
}

export default Folio;