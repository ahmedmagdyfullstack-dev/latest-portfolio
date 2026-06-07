import "./styles/About.css";
import { impacts, profile } from "../data/resume";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">{profile.summary}</p>
        <div className="impact-grid">
          {impacts.map((impact) => (
            <span key={impact}>{impact}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
