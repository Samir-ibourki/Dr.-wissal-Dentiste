import Apropos from "./components/Apropos";
import Avis from "./components/Avix";
import Contact from "./components/Contact";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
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
      <Contact />
      <Footer />
    </>
  );
}

export default App;
