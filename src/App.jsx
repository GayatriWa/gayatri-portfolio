import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";



function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Home />
        <About />
        <Skills />
        <Experience />
       <Projects />
       <Contact />
      </main>
    </BrowserRouter>
  );
}

export default App;