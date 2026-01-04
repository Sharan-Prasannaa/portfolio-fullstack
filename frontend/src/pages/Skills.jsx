import { useEffect, useState } from "react";
import { fetchSkills } from "../api/resumeApi";
import "../styles/Skills.css";
const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "React", level: 75 },
      { name: "Bootstrap", level: 80 },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node.js", level: 70 },
      { name: "PHP", level: 80 },
      { name: "Laravel", level: 75 },
    ],
  },
];


const SkillsSection = () => {
  return (
    <section id="skills_section" className="skills-section">
      <div className="container">

        {/* SECTION HEADER */}
        <div className="skills-header text-center">
          <h2 className="skills-title">Technical Skills</h2>
          <div className="skills-line"></div>
          <p className="skills-subtitle">
            A comprehensive toolkit built through hands-on experience in
            full-stack development and data analytics.
          </p>
        </div>

        {/* SKILLS GRID */}
        <div className="row skills-grid">
          {skillCategories.map((category) => (
            <div key={category.title} className="col-lg-4 col-md-6 col-12">
              <div className="skills-card">

                <h3 className="skills-card-title">
                  {category.title}
                </h3>

                {category.skills.map((skill) => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-label">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>

                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SkillsSection;

