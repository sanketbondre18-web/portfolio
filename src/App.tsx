import Navbar from './components/Navbar';
import MaskHero from './components/MaskHero';
import Portfolio from './components/Portfolio';

export default function App() {
  return (
    <>
      <Navbar />
      <div id="home">
        <MaskHero />
      </div>
      <Portfolio />
    </>
  );
}
