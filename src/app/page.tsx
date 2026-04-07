import About from "@/components/home/About";
import Contact from "@/components/home/Contact";
import Footer from "@/components/home/Footer";
import Hero from "@/components/home/Hero";
import Navbar from "@/components/home/navbar";
import Projects from "@/components/home/Projects/Projects";
import Skills from "@/components/home/Skills";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About/>
      <Skills/>
      <Projects/>
      <Contact/>
      <Footer/>
      {/* <h1>projects</h1> */}
      {/* <h1>skills</h1> */}
      {/* <h1>contact</h1> */}
    </div>
  );
}
