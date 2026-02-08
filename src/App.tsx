import { ScrollGuide } from "./components/ScrollGuide";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Navbar } from "./sections/Navbar";
import { Projects } from "./sections/Projects";

function App() {
  return (
    <>
      <main className="relative mx-auto max-w-7xl">
        <Navbar />

        <Hero />
        <About />
        <Projects />
        <Experience />
        <Education />
        <Contact />

        <Footer />
      </main>
      <ScrollGuide />
    </>
  );
}

export default App;
