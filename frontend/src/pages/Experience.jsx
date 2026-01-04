import { Calendar, Building2, ChevronRight } from "lucide-react";
import "../styles/Experience.css";

const experiences = [
  {
    company: "Simpliaxis Solutions Pvt. Ltd.",
    role: "PHP Laravel Developer",
    location: "Bangalore",
    period: "December 2024 - Current",
    highlights: [
      {
        category: "Application Development",
        points: [
          "Build and maintain Laravel applications using MVC architecture and OOP principles",
          "Optimize code and create reusable helper functions to improve maintainability",
          "Monitored delivery via Cloudflare CDN, reducing page load time by 25%",
        ],
      },
      {
        category: "API & Database Operations",
        points: [
          "Integrated RESTful and Trustpilot APIs with Laravel migrations",
          "Optimized MySQL queries, reducing PHP execution time from ~1s to ~90ms (~90% improvement)",
          "Implemented user authentication and session management",
        ],
      },
      {
        category: "Frontend & Automation",
        points: [
          "Enhanced client-side interactivity using AJAX and JavaScript",
          "Automated workflows using Laravel jobs, queues, and Cron tasks",
        ],
      },
      {
        category: "Performance & Issue Resolution",
        points: [
          "Track and resolve bugs via Jira, reducing resolution time by 30%",
          "Manage code through Bitbucket with AI-enabled debugging tools",
        ],
      },
    ],
  },
  {
    company: "Gofrugal Technologies",
    role: "Java Developer Intern",
    location: "Chennai",
    period: "August 2022 – February 2023",
    highlights: [
      {
        category: "Development",
        points: [
          "Developed web applications with 15% reduction in setup time",
          "Designed JSP pages with CSS and JavaScript, improving user satisfaction by 20%",
          "Tested and debugged RESTful APIs using Postman, reducing bugs by 30%",
          "Used Git for version control ensuring efficient collaboration",
        ],
      },
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience_section">
      <div className="experience-container">
        <h2 className="experience-title">Professional Experience</h2>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div className="timeline-row" key={index}>
              {/* LEFT SIDE */}
              <div className="timeline-side left">
                {index % 2 === 0 && (
                  <div className="experience-card">
                    <CardContent exp={exp} />
                  </div>
                )}
              </div>

              {/* CENTER LINE + DOT */}
              <div className="timeline-center">
                <span className="timeline-dot" />
              </div>

              {/* RIGHT SIDE */}
              <div className="timeline-side right">
                {index % 2 !== 0 && (
                  <div className="experience-card">
                    <CardContent exp={exp} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CardContent = ({ exp }) => (
  <>
    <span className="period">
      <Calendar size={14} />
      {exp.period}
    </span>

    <h3>{exp.role}</h3>

    <div className="company">
      <Building2 size={16} />
      {exp.company}
      <span className="separator">•</span>
      {exp.location}
    </div>

    {exp.highlights.map((group, i) => (
      <div className="highlight-group" key={i}>
        <h4>{group.category}</h4>
        <ul>
          {group.points.map((point, j) => (
            <li key={j}>
              <ChevronRight size={16} />
              {point}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </>
);

export default Experience;
