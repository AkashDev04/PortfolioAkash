import './styles/About.css';
import { config } from '../config';
export default function About() {
  return <section className="about-section" id="about"><div className="about-me about-recruiter">
    <div className="about-kicker title">02 / ABOUT</div><h2>About <span>me.</span></h2>
    <p className="para about-lead">{config.about.lead}</p><p className="about-copy">{config.about.description}</p>
    <div className="about-principles">{config.about.principles.map((item, i) => <div key={item.title}><span>0{i+1}</span><div><h4>{item.title}</h4><p>{item.text}</p></div></div>)}</div>
  </div></section>;
}
