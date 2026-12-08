import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { config } from "../config";
import "./styles/WhatIDo.css";

const WhatIDo = () => {
  const cards = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const target = cards.current;
    if (!target || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true); return;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setRevealed(true); observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  const skills = [config.skills.develop, config.skills.design];
  return (
    <div className={`whatIDO${revealed ? ' what-revealed' : ''}`}>
      <div className="what-box">
        <h2 className="title what-title"><span>W<span className="hat-h2">HAT</span></span><span>I<span className="do-h2"> DO</span></span></h2>
      </div>
      <div className="what-box">
        <div className="what-box-in" ref={cards}>
          <div className="what-border2" aria-hidden="true"><svg width="100%" height="100%"><line x1="0" y1="0" x2="0" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="7,7"/><line x1="100%" y1="0" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="7,7"/></svg></div>
          {skills.map((skill, index) => (
            <div key={skill.title} className={`what-content what-noTouch${expanded === index ? ' what-content-active' : ''}${expanded !== null && expanded !== index ? ' what-sibling' : ''}`} onClick={event => {
              if (window.matchMedia('(hover: none), (pointer: coarse)').matches && !(event.target instanceof Element && event.target.closest('button'))) setExpanded(value => value === index ? null : index);
            }}>
              <div className="what-border1" aria-hidden="true"><svg width="100%" height="100%">{index === 0 && <line x1="0" y1="0" x2="100%" y2="0" stroke="white" strokeWidth="2" strokeDasharray="6,6"/>}<line x1="0" y1="100%" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="6,6"/></svg></div>
              <div className="what-corner" aria-hidden="true"/>
              <div className="what-content-in">
                <h3>{skill.title}</h3><h4>{skill.description}</h4><p>{skill.details}</p>
                <div className="what-details" onTransitionEnd={event => { if (event.propertyName === "grid-template-rows") ScrollTrigger.refresh(); }} id={`what-details-${index}`}><div><h5>Skillset &amp; tools</h5><div className="what-content-flex">{skill.tools.map(tool => <div key={tool} className="what-tags">{tool}</div>)}</div></div></div>
              </div>
              <button type="button" className="what-arrow" aria-label={`${expanded === index ? 'Collapse' : 'Expand'} ${skill.title} tools`} aria-expanded={expanded === index} aria-controls={`what-details-${index}`} onClick={() => setExpanded(value => value === index ? null : index)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default WhatIDo;
