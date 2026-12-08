import { TextSplitter } from "../../utils/textSplitter";
import gsap from "gsap";
import { lenis } from "../Navbar";

export function initialFX() {
  document.body.style.overflowY = "auto";
  if (lenis) {
    lenis.start();
  }
  const main = document.querySelector("main");
  if (!main || main.classList.contains("main-active")) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.style.backgroundColor = '#0b080c';
    return;
  }
  main.classList.add("main-active");
  if (window.innerWidth <= 1024) {
    document.body.style.backgroundColor = '#0b080c';
    // Keep the mobile entrance aligned without altering the original portrait.
    const tween = gsap.fromTo('.landing-intro, .landing-info, .hero-avatar-slot',
      { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.08, clearProps: 'opacity,transform' });
    return () => { tween.revert(); main.classList.remove('main-active'); };
  }
  const context = gsap.context(() => {
  gsap.to("body", {
    backgroundColor: "#0b080c",
    duration: 0.5,
    delay: 1,
  });

  const selectors = [".landing-info h3", ".landing-intro h2", ".hero-name-part"];
  const elements = selectors.flatMap(selector => Array.from(document.querySelectorAll(selector)));
  const landingText = new TextSplitter(elements, {
    type: "chars,lines",
    linesClass: "split-line",
  });
  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  gsap.fromTo('.hero-role', { opacity: 0, y: 16 }, {
    opacity: 1, y: 0, duration: 0.9, ease: 'power2.out', delay: 0.5,
    clearProps: 'opacity,transform',
  });
  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );
  return () => landingText.revert();
  });
  return () => { context.revert(); main.classList.remove("main-active"); };
}
