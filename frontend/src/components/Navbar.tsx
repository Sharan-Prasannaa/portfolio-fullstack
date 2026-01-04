import React, { useEffect, useState } from "react";
import "../styles/Navbar.css";
import { scrollToId } from "../utils/scrollTo";

/* ===================== TYPES ===================== */

type FormData = {
  name: string;
  email: string;
  type: "individual" | "corporate" | "";
  company: string;
  message: string;
};

type Errors = Partial<Record<keyof FormData | "general", string>>;

type NavbarHeaderProps = {
  scrolled: boolean;
  onNavigate: (id: string) => void;
  onDownload: () => void;
};

type ModalRightFormProps = {
  success: boolean;
  loading: boolean;
  shake: boolean;
  formData: FormData;
  errors: Errors;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  onTypeChange: (type: "individual" | "corporate") => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
};

/* ===================== MAIN ===================== */

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    type: "",
    company: "",
    message: "",
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const handleTypeChange = (type: "individual" | "corporate") => {
    setFormData((p) => ({
      ...p,
      type,
      company: type === "individual" ? "" : p.company,
    }));
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const newErrors: Errors = {};
    if (!formData.name) newErrors.name = "Name required";
    if (!formData.email) newErrors.email = "Email required";
    if (!formData.type) newErrors.type = "Select a type";

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      setShake(true);
      setTimeout(() => setShake(false), 400);
      setLoading(false);
      return;
    }

    setSuccess(true);
    setTimeout(() => {
      setShowModal(false);
      setSuccess(false);
      setLoading(false);
    }, 1500);
  };

  return (
    <>
      <NavbarHeader
        scrolled={scrolled}
        onNavigate={(id) => scrollToId(id)}
        onDownload={() => setShowModal(true)}
      />

      {showModal && (
        <div
          className="contact-modal-overlay"
          onClick={() => !loading && setShowModal(false)}
        >
          <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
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
};

export default Navbar;

/* ===================== MEMOIZED ===================== */

const NavbarHeader = React.memo<NavbarHeaderProps>(
  ({ scrolled, onNavigate, onDownload }) => (
    <nav className={`custom-navbar ${scrolled ? "scrolled" : ""}`}>
      <ul className="pill-nav">
        {["home", "about", "skills", "experience", "contact"].map((id) => (
          <li key={id} onClick={() => onNavigate(`${id}_section`)}>
            {id}
          </li>
        ))}
      </ul>
      <button className="download-btn" onClick={onDownload}>
        Download CV
      </button>
    </nav>
  )
);

const ModalLeft = React.memo(() => (
  <div className="contact-modal-left">
    <div className="mail-illustration">📩</div>
  </div>
));

const ModalRightForm = React.memo<ModalRightFormProps>(
  ({
    success,
    loading,
    shake,
    formData,
    errors,
    onChange,
    onTypeChange,
    onSubmit,
  }) => {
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
        <form className={shake ? "shake" : ""} onSubmit={onSubmit}>
          <input
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={onChange}
            disabled={loading}
          />
          {errors.name && <span>{errors.name}</span>}

          <input
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={onChange}
            disabled={loading}
          />
          {errors.email && <span>{errors.email}</span>}

          <div>
            <label>
              <input
                type="radio"
                checked={formData.type === "individual"}
                onChange={() => onTypeChange("individual")}
                disabled={loading}
              />
              Individual
            </label>

            <label>
              <input
                type="radio"
                checked={formData.type === "corporate"}
                onChange={() => onTypeChange("corporate")}
                disabled={loading}
              />
              Corporate
            </label>
          </div>

          {formData.type === "corporate" && (
            <input
              name="company"
              placeholder="Company"
              value={formData.company}
              onChange={onChange}
              disabled={loading}
            />
          )}

          <textarea
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={onChange}
            disabled={loading}
          />

          <button disabled={loading}>
            {loading ? "Downloading..." : "Download"}
          </button>
        </form>
      </div>
    );
  }
);
