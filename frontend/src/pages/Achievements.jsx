import { Award, Trophy, Users, Medal, Star } from "lucide-react";
import "../styles/Achievements.css";

const achievements = [
  {
    icon: Award,
    title: "Best Outgoing Student",
    year: "2019 – 2023",
    description:
      "Recognized for academic excellence and outstanding contribution to the institution.",
  },
  {
    icon: Trophy,
    title: "Harish Memorial Award",
    year: "Academic Excellence",
    description:
      "Prestigious award for consistent academic performance and dedication.",
  },
  {
    icon: Medal,
    title: "India National Representative",
    year: "Taekwondo Poomsae",
    description:
      "Represented India at international Taekwondo Poomsae championships.",
  },
  {
    icon: Trophy,
    title: "Inter-Zonal Champion",
    year: "2020 · 2022 · 2023",
    description:
      "Secured first place in Inter-Zonal tournaments for three consecutive years.",
  },
];

const leadership = [
  { role: "Secretary", organization: "IAEMP" },
  { role: "Executive Member", organization: "EEETA" },
  { role: "Executive Member", organization: "CODISTA" },
];

const AchievementsSection = () => {
  return (
    <section id="achievements">
      <div className="achievements-container">
        {/* Header */}
        <div className="achievements-header">
          <h2>Achievements & Leadership</h2>
          <p>
            Recognition for excellence in academics, sports, and leadership
            roles.
          </p>
        </div>

        {/* Achievements */}
        {/* Achievements Grid */}
        <div className="achievements-grid mb-12">
        {achievements.map((achievement) => (
            <div className="achievement-card" key={achievement.title}>
            <div className="achievement-icon">
                <achievement.icon className="w-7 h-7" />
            </div>

            <h3 className="achievement-title">{achievement.title}</h3>
            <p className="achievement-subtitle">{achievement.subtitle}</p>
            <p className="achievement-description">{achievement.description}</p>
            </div>
        ))}
        </div>

        {/* Leadership */}
        <div className="leadership-section">
          <h3>
            <Users size={20} /> Leadership Roles
          </h3>

          <div className="leadership-grid">
            {leadership.map((item, index) => (
              <div className="leadership-card" key={index}>
                <Star size={16} />
                <p className="role">{item.role}</p>
                <p className="org">{item.organization}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sports Highlight */}
        <div className="sports-highlight">
          <div className="sports-text">
            <h3>National Athlete</h3>
            <p>
              Proud to represent India in Taekwondo, combining discipline,
              dedication, and professional excellence.
            </p>
          </div>

          <div className="sports-stats">
            <div>
              <strong>3×</strong>
              <span>Champion</span>
            </div>
            <div>
              <strong>🇮🇳</strong>
              <span>India Rep</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
