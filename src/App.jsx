import { Suspense } from "react";
import Apropos from "./components/Apropos";
import Avis from "./components/Avix";
import Contact from "./components/Contact";
import FAQ from "./components/FAQ";
//import FloatingContact from "./components/FloatingContact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Soins from "./components/Soins";
import SplashScreen from "./components/SplashScreen";

function App() {
  return (
    <>
      <SplashScreen />
      <Navbar />
      <Hero />
      <Soins />
      <Apropos />
      <Avis />
      <FAQ />
      <Contact />
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      {/* <FloatingContact /> */}
    </>
  );
}

export default App;
