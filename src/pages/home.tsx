import AnimatedSVG from "../components/animatedSVG";

type HomeProps = {
  setActivePage: (page: 'home' | 'about' | 'contact' | 'cv' | 'folio') => void;
};

function Home({ setActivePage }: HomeProps) {
  return (
    <section className="page home-page">
       <AnimatedSVG setActivePage={setActivePage} />
    </section>
  );
}

export default Home;
