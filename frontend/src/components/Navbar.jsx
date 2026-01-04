import React, { useEffect, useState } from "react";
import "../styles/Navbar.css";
import { scrollToId } from "../utils/scrollTo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [pdfUrl, setPdfUrl] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [shake, setShake] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    type: "",
    company: "",
    message: "",
  });

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  
  /* Fetch resume */
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/resume/")
      .then((res) => res.json())
      .then((data) => setPdfUrl(data.url));
  }, []);
  
  /* Navbar scroll effect */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id.replace("_section", ""));
          }
        });
      },
      { threshold: 0.6 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const section = document.getElementById(`${id}_section`);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const navigate = (id) => { scrollToId(id); };

  /* ESC close */
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && setShowModal(false);
    if (showModal) window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [showModal]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleTypeChange = (type) => {
    setFormData((prev) => ({
      ...prev, type, company: type === "individual" ? "" : prev.company,
    }));
    setErrors((prev) => ({ ...prev, type: undefined, company: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!isValidEmail(formData.email))
      newErrors.email = "Enter a valid email address";
    if (!formData.type) newErrors.type = "Please select a type";
    if (formData.type === "corporate" && !formData.company.trim())
      newErrors.company = "Company name is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setShake(true);
      setTimeout(() => setShake(false), 400);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/resume-lead/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to submit");

      setSuccess(true);

      setTimeout(() => {
        window.location.href = pdfUrl;
        setShowModal(false);
        setSuccess(false);
        setLoading(false);
      }, 1600);
    } catch (err) {
      setErrors({ general: "Something went wrong. Please try again." });
      setLoading(false);
    }
  };

  return (
    <>
      <NavbarHeader scrolled={scrolled} activeSection={activeSection} onNavigate={scrollToId} onDownload={() => setShowModal(true)}/>
      {showModal && (
        <div className="contact-modal-overlay" onClick={() => !loading && setShowModal(false)}>
          <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => !loading && setShowModal(false)}>
              ×
            </button>

            <ModalLeft />
            <ModalRightForm
              success={success}
              loading={loading}
              shake={shake}
              formData={formData}
              errors={errors}
              onChange={handleChange}
              onTypeChange={handleTypeChange}
              onSubmit={handleSubmit}
            />
          </div>
        </div>
      )}
    </>
  );
}

const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
]
/* ================= MEMOIZED COMPONENTS ================= */
const NavbarHeader = React.memo(function NavbarHeader({scrolled,activeSection, onNavigate,onDownload}) {
  return (
    <nav className={`custom-navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <div className="logo">
          <img src="images/corner-logo.png" className="logo-img logo-white" />
          <img src="images/corner-logo.png" className="logo-img logo-dark" />
        </div>
        <div className="pill-nav-wrapper">
          <ul className="pill-nav" role="menubar">
            {NAV_ITEMS.map(({ label, id }) => (
              <li key={id} className={activeSection === id ? "active" : ""} onClick={() => onNavigate(`${id}_section`)}>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <button className="download-btn" onClick={onDownload}>
          Download CV
        </button>
      </div>
    </nav>
  );
});

const ModalLeft = React.memo(function ModalLeft() {
  return (
    <div className="contact-modal-left">
      <div className="mail-illustration">
        <svg width="96" height="96" viewBox="0 0 24 24" fill="none">
          <path d="M3 6h18v12H3V6z" stroke="white" strokeWidth="1.5" />
          <path d="M3 6l9 7 9-7" stroke="white" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
});

const ModalRightForm = React.memo(function ModalRightForm({
  success,
  loading,
  shake,
  formData,
  errors,
  onChange,
  onTypeChange,
  onSubmit,
}) {
  if (success) {
    return (
      <div className="contact-modal-right success-box">
        <div className="checkmark">✓</div>
        <p>Thank you! Download starting…</p>
      </div>
    );
  }

  return (
    <div className="contact-modal-right">
      <h3>Download Resume</h3>

      <form className={shake ? "shake" : ""} onSubmit={onSubmit}>
        <input name="name" placeholder="Name"
          value={formData.name} onChange={onChange} disabled={loading}/>
        {errors.name && <span className="error-text">{errors.name}</span>}

        <input name="email" placeholder="Email"
          value={formData.email} onChange={onChange} disabled={loading}/>
        {errors.email && <span className="error-text">{errors.email}</span>}

        <div className="radio-group">
          <label className="radio-option">
            <input type="radio" name="type" value="individual"
              checked={formData.type === "individual"} onChange={() => onTypeChange("individual")} disabled={loading}/>
            <span className="custom-radio"></span>
            Individual
          </label>

          <label className="radio-option">
            <input type="radio" name="type" value="corporate"
              checked={formData.type === "corporate"} onChange={() => onTypeChange("corporate")} disabled={loading}/>
            <span className="custom-radio"></span>
            Corporate
          </label>
        </div>
        {errors.type && <p className="error-text">{errors.type}</p>}
        
        {formData.type === "corporate" && (
          <input name="company" placeholder="Company"
            value={formData.company} onChange={onChange} disabled={loading}/>
        )}
        {errors.company && <span className="error-text">{errors.company}</span>}
        
        <div className="form-group">
          <textarea name="message" placeholder="Message (optional)"
            value={formData.message} onChange={onChange} disabled={loading}/>
        </div>
        {errors.general && <span className="error-text">{errors.general}</span>}
        <button type="submit" disabled={loading}>
          {loading ? "Downloading..." : "Download"}
        </button>
      </form>
    </div>
  );
});