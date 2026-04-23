import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Nalaria from './sections/Nalaria';
import Experia from './sections/Experia';
import Problem from './sections/Problem';
import Solution from './sections/Solution';
import Programs from './sections/Programs';
import How from './sections/How';
import Benefits from './sections/Benefits';
import Gallery from './sections/Gallery';
import CTA from './sections/CTA';
import Footer from './sections/Footer';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Nalaria />
        <Experia />
        <Problem />
        <Solution />
        <Programs />
        <How />
        <Benefits />
        <Gallery />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
