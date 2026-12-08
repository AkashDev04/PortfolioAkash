import "./styles/Work.css";
import ProjectCard from "./ProjectCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { config } from "../config";
import { lenis } from "./Navbar";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 769px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)", () => {

    const distance = () => {
      const track = document.querySelector<HTMLElement>(".work-flex");
      if (!track || !track.lastElementChild) return 0;
      const last = track.lastElementChild as HTMLElement;
      const left = track.getBoundingClientRect().left - Number(gsap.getProperty(track, "x") || 0);
      return Math.max(0, left + last.offsetLeft + last.offsetWidth + 24 - window.innerWidth);
    };

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: () => `+=${Math.max(1, distance())}`,
        scrub: 1,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        id: "work",
        invalidateOnRefresh: true,
      },
    });

    timeline.to(".work-flex", {
      x: () => -distance(),
      ease: "none",
    });

    const track = document.querySelector<HTMLElement>(".work-flex");
    const onFocus = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const card = target.closest<HTMLElement>(".work-box");
      const trigger = timeline.scrollTrigger;
      if (!card || !trigger || !trigger.isActive) return;
      const bounds = card.getBoundingClientRect();
      if (bounds.left >= 0 && bounds.right <= window.innerWidth) return;
      const travel = distance();
      if (travel <= 0) return;
      const x = Math.max(0, Math.min(travel, card.offsetLeft));
      const y = trigger.start + (trigger.end - trigger.start) * x / travel;
      if (lenis) lenis.scrollTo(y, { immediate: true });
      else window.scrollTo(0, y);
    };
    track?.addEventListener("focusin", onFocus);
    // Refresh ScrollTrigger after layout settles
    ScrollTrigger.refresh();

    // Clean up
    return () => {
      track?.removeEventListener("focusin", onFocus);
      timeline.scrollTrigger?.kill();
      timeline.kill();
      gsap.set(".work-flex", { clearProps: "transform" });
    };
    });
    return () => media.revert();
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Selected <span>work.</span>
        </h2>
        <p className="selected-work-intro">Real problems, engineering decisions and results. <span>Scroll to explore →</span></p>
        <div className="work-flex">
          {config.projects.map((project, index) => (
            <div className="work-box selected-work-box" key={project.id}><ProjectCard project={project} index={index}/></div>
          ))}
          {/* See All Works Button */}
          <div className="work-box work-box-cta">
            <div className="see-all-works">
              <h3>Explore my projects</h3>
              <p>Detailed engineering case studies and results</p>
              <Link to="/myworks" className="see-all-btn" data-cursor="disable">
                See All Works →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
