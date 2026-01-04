import ModalImage from "react-modal-image";
import "../styles/Projects.css"; // optional additional styles

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Website",
      image: "/images/project1.jpg",
    },
    {
      title: "Portfolio App",
      image: "/images/project2.jpg",
    },
    {
      title: "Dashboard UI",
      image: "/images/project3.jpg",
    },
  ];

  return (
    <section className="projects section-padding" id="projects">
      <div className="container">
        <h2 className="section-title mb-5">My Projects</h2>

        <div className="grid">
          {projects.map((p, i) => (
            <div className="project-card" key={i}>
              <ModalImage small={p.image} large={p.image} alt={p.title} />
              <h3 className="project-title">{p.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
