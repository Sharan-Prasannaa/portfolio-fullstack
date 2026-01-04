import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { fetchAbout } from "../api/resumeApi";
import "../styles/About.css";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

const About = () => {
  const [about, setAbout] = useState([]);

  useEffect(() => {
    fetchAbout().then(setAbout);
  }, []);

  return (
    <section className="about-section" id="about">
      
      {/* HEADING */}
      <motion.h2
        className="about-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        ABOUT ME
      </motion.h2>

      {/* LINE */}
      <motion.div
        className="about-line"
        initial={{ width: 0 }}
        whileInView={{ width: "80px" }}
        transition={{ duration: 0.6 }}
      />

      <div className="container">

        {/* DESCRIPTION */}
        <motion.p
          className="about-main-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          I'm Sharan Prasannaa — a developer who builds clean, efficient, and
          user-focused digital experiences. I enjoy transforming ideas into
          functional systems using thoughtful engineering and modern web
          technologies.
        </motion.p>

        {/* DETAILS GRID */}
        <div className="row about-info-row">

          <div className="col-lg-6 col-md-6 col-12">
            <p><span>Name:</span> Sharan Prasannaa</p>
            <p><span>Degree:</span> Bachelor of Engineering</p>
            <p><span>Phone:</span> +91 XXXXX XXXXX</p>
            <p><span>Address:</span> India</p>
          </div>

          <div className="col-lg-6 col-md-6 col-12">
            <p><span>Birthday:</span> 7 June 2001</p>
            <p><span>Experience:</span> 1+ Year</p>
            <p><span>Email:</span> sharanprasannaa@gmail.com</p>
            <p><span>Freelance:</span> Available</p>
          </div>

        </div>

        {/* CARDS */}
        <div className="row about-cards">

          <div className="col-lg-4 col-md-6 col-12">
            <motion.div 
              className="about-card"
              whileHover={{ scale: 1.05 }}
            >
              <h3>1+</h3>
              <p>Years of <span>Experience</span></p>
            </motion.div>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <motion.div 
              className="about-card"
              whileHover={{ scale: 1.05 }}
            >
              <h3>10+</h3>
              <p>Completed <span>Projects</span></p>
            </motion.div>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <motion.div 
              className="about-card"
              whileHover={{ scale: 1.05 }}
            >
              <h3>3+</h3>
              <p>Happy <span>Clients</span></p>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}



const AboutSection = () => {
  return (
    <div id="about_section" className="container about-section">
      <motion.h2
          className="about-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          ABOUT ME
        </motion.h2>
      <div className="row align-items-start mt-5">
        
        {/* LEFT COLUMN — TEXT */}
        <div className="col-lg-6 col-12 mb-4">
          <motion.p
            className="about-main-text text-start"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            I'm a PHP Laravel Developer with strong expertise in API integration,
            AJAX-based enhancements, and intelligent debugging. My focus is on SQL
            optimization techniques and building high-performance, maintainable,
            and scalable solutions.
          </motion.p>

          <motion.p
            className="about-main-text text-start"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            Beyond coding, I'm a national-level Taekwondo athlete who has represented
            India in the Poomsae Championship. This discipline translates into my
            work ethic—precision, dedication, and continuous improvement.
          </motion.p>

          <motion.p
            className="about-main-text text-start"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            I believe in writing clean, efficient code and delivering solutions
            that stand the test of time. Whether it's optimizing database queries
            or architecting scalable applications, I approach every challenge
            with the same commitment to excellence.
          </motion.p>
        </div>

        {/* RIGHT COLUMN — STACKED CARDS */}
        <div className="col-lg-6 col-12">

          <motion.div className="about-card mb-4" whileHover={{ scale: 1.03 }}>
            <div className="d-flex align-items-start gap-3">
              <div className="about-icon"><GraduationCap/></div>
              <div>
                <h5 className="about-card-title">Education</h5>
                <p>Bachelor of Engineering in Electrical and Electronics</p>
                <p><strong>CGPA:</strong> 8.6</p>
              </div>
            </div>
          </motion.div>

          <motion.div className="about-card mb-4" whileHover={{ scale: 1.03 }}>
            <div className="d-flex align-items-start gap-3">
              <div className="about-icon"><MapPin/></div>
              <div>
                <h5 className="about-card-title">Institution</h5>
                <p>Sri Ramakrishna Engineering College</p>
                <p>Coimbatore, Tamil Nadu</p>
              </div>
            </div>
          </motion.div>

          <motion.div className="about-card" whileHover={{ scale: 1.03 }}>
            <div className="d-flex align-items-start gap-3">
              <div className="about-icon"><Calendar/></div>
              <div>
                <h5 className="about-card-title">Graduation</h5>
                <p>2019 – 2023</p>
                <p>Best Outgoing Student Award</p>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </div>

  );
};

export default AboutSection;
