import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Experience from "./pages/Experience";
import AchievementsSection from "./pages/Achievements";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";


// eslint-disable-next-line
import "./styles/bootstrap.min.css";
import "./styles/bootstrap-icons.css";
import "./styles/magnific-popup.css";
import "./styles/theme.css";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Experience />
      {/* <Projects /> */}
      <AchievementsSection />
      <Contact />
      <Footer />
      <div className="footer">© 2024 Sharath — All rights reserved</div>
    </>
  );
}

export default App;
