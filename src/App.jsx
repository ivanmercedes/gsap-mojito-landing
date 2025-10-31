import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerEffect(ScrollTrigger, SplitText);

function App() {
  return (
    <>
      <h1 className="text-3xl text-red-500">hola</h1>
    </>
  );
}

export default App;
