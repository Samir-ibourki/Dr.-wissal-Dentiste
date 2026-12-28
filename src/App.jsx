import Apropos from "./components/Apropos";
import Avis from "./components/Avix";
import FAQ from "./components/FAQ";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Soins from "./components/Soins";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Soins />
      <Apropos />
      <Avis />
      <FAQ />
    </>
  );
}

export default App;
