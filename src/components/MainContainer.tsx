import { PropsWithChildren, useEffect, useState } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import TechStackNew from "./TechStackNew";
import CallToAction from "./CallToAction";
import BeyondCode from "./BeyondCode";
import { setAllTimeline } from "./utils/GsapScroll";
import setSplitText, { clearSplitText } from "./utils/splitText";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLoading } from "../context/LoadingProvider";
import { compactQuery, reducedMotionQuery, deviceHints, prefersStaticAvatar } from "./Character/utils/renderProfile";
import { initialFX } from "./utils/initialFX";

const MainContainer = ({ children }: PropsWithChildren) => {
  const [compact, setCompact] = useState(() => window.matchMedia(compactQuery).matches);
  const [staticAvatar, setStaticAvatar] = useState(prefersStaticAvatar);
  const [shouldRenderCharacter, setShouldRenderCharacter] = useState(false);
  const { isLoading, setLoading } = useLoading();

  useEffect(() => {
    const layout = window.matchMedia(compactQuery);
    const motion = window.matchMedia(reducedMotionQuery);
    const connection = deviceHints().connection;
    const update = () => {
      setCompact(layout.matches);
      setStaticAvatar(prefersStaticAvatar());
    };
    layout.addEventListener('change', update);
    motion.addEventListener('change', update);
    connection?.addEventListener('change', update);
    update();
    return () => {
      layout.removeEventListener('change', update);
      motion.removeEventListener('change', update);
      connection?.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (staticAvatar) {
      setShouldRenderCharacter(false);
      setLoading(100);
      return;
    }
    const mount = () => setShouldRenderCharacter(true);
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(mount, { timeout: compact ? 1000 : 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(mount, compact ? 300 : 1200);
    return () => window.clearTimeout(timer);
  }, [staticAvatar, compact, setLoading]);

  useEffect(() => {
    const reduced = window.matchMedia(reducedMotionQuery);
    let context: gsap.Context | undefined;
    let timer: number | undefined;
    const rebuild = () => {
      context?.revert();
      clearSplitText();
      if (!reduced.matches) {
        context = gsap.context(() => { setAllTimeline(); });
        setSplitText();
      }
    };
    const resize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(rebuild, 180);
    };
    // Ignore mobile browser chrome height changes; rebuild only on width changes.
    let lastWidth = window.innerWidth;
    const widthChange = () => {
      if (lastWidth === window.innerWidth) return;
      lastWidth = window.innerWidth;
      resize();
    };
    rebuild();
    window.addEventListener('resize', widthChange);
    reduced.addEventListener('change', rebuild);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', widthChange);
      reduced.removeEventListener('change', rebuild);
      context?.revert();
      clearSplitText();
    };
  }, []);

  useEffect(() => {
    if (isLoading) return;
    let cleanup: (() => void) | undefined;
    const timer = window.setTimeout(() => {
      cleanup = initialFX();
      ScrollTrigger.refresh();
    }, 50);
    return () => { window.clearTimeout(timer); cleanup?.(); };
  }, [isLoading]);

  const avatar = !staticAvatar && shouldRenderCharacter ? children : null;
  return (
    <div className="container-main">
      {!compact && !staticAvatar && <Cursor />}
      <Navbar />
      {!compact && <SocialIcons />}
      {!compact && avatar}
      <div className="container-main">
        <Landing staticAvatar={staticAvatar}>{compact ? avatar : null}</Landing>
        <About />
        <WhatIDo />
        <Career />
        <Work />
        <TechStackNew />
        <BeyondCode />
        <CallToAction />
        <Contact />
      </div>
    </div>
  );
};

export default MainContainer;
