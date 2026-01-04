import { useEffect, useState } from "react";
import { Mail, Github, Linkedin } from "lucide-react";
import { fetchContact } from "../api/resumeApi";
import "../styles/Contact.css";
import ContactForm from "./ContactForm";
import Footer from "../components/Footer";

export default function Contact() {
  const [contact, setContact] = useState(null);

  useEffect(() => {
    fetchContact()
      .then((data) => setContact(data))
      .catch(console.error);
  }, []);

  if (!contact) {
    return (
      <section id="contact">
        <p style={{ textAlign: "center" }}>Loading contact details...</p>
      </section>
    );
  }

  return (
    <section id="contact_section">
      <div className="contact-container ">
        {/* Header */}
        <div className="contact-header">
          <h2>Get In Touch</h2>
          <p>
            Feel free to reach out for opportunities, collaborations, or just a
            friendly chat.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="contact-grid">
          {/* Email */}
          <a href={`mailto:${contact.email}`} className="contact-card">
            <div className="contact-icon">
              <Mail size={22} />
            </div>
            <h3>Email</h3>
            <p>{contact.email}</p>
          </a>

          {/* GitHub */}
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <div className="contact-icon">
              <Github size={22} />
            </div>
            <h3>GitHub</h3>
            <p>github.com</p>
          </a>

          {/* LinkedIn */}
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <div className="contact-icon">
              <Linkedin size={22} />
            </div>
            <h3>LinkedIn</h3>
            <p>linkedin.com</p>
          </a>
        </div>
        {/* NEW FORM BELOW */}
        <ContactForm />
      </div>
      
    </section>
  );
}
