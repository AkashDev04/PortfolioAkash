import "./styles/Career.css";
import { config } from "../config";


const Career = () => {
  return (
    <div className="career-section section-container" id="experience">
      <div className="career-container">
        <h2>
          Experience <span>&</span>
          <br /> education.
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {config.experiences.map((exp, index) => (
            <div key={index} className="career-info-box">
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{exp.position}</h4>
                  <h5>{exp.company}</h5>
                </div>
                <h3 className="career-period">{exp.period}</h3>
              </div>
              <div className="career-description"><p>{exp.description}</p>{exp.cgpa && <div className="career-cgpa"><strong>{exp.cgpa}</strong><span>CGPA</span></div>}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
