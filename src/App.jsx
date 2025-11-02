import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import About from "./components/About";
import CockTails from "./components/Cocktails";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Art from "./components/Art";

gsap.registerPlugin(ScrollTrigger, SplitText);

function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <CockTails />
      <About />
      <Art />
    </main>
  );
}

export default App;
