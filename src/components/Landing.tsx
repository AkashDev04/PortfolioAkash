import { PropsWithChildren } from 'react';
import './styles/Landing.css';
import { config } from '../config';
import { lenis } from './Navbar';
const Landing=({children,staticAvatar=false}:PropsWithChildren<{staticAvatar?:boolean}>)=>{
 const [firstName,...lastName]=config.developer.fullName.split(' ');
 return <section className="landing-section" id="landingDiv"><div className="landing-container">
  <div className="landing-intro"><div className="hero-availability"><i/> Open to software development roles</div><h2>Hello! I'm</h2><h1><span className="hero-name-part">{firstName.toUpperCase()}</span><br/><span className="hero-name-part">{lastName.join(' ').toUpperCase()}</span></h1><p className="hero-location">Kolhapur, Maharashtra · India</p></div>
  <div className="landing-info"><h3>Full-stack & applied AI</h3><h2 className="hero-role" aria-label="Software Developer"><span className="role-window role-primary" aria-hidden="true"><span className="role-track"><span>Software</span><span>Software</span></span></span><span className="role-window role-secondary" aria-hidden="true"><span className="role-track"><span>Developer</span><span>Developer</span></span></span></h2><p className="hero-focus">I build thoughtful, reliable software around real problems — from the first interface to the last API test.</p><div className="hero-actions"><a href="#work" data-cursor="disable" onClick={e=>{const el=document.getElementById('work');if(lenis&&el){e.preventDefault();lenis.scrollTo(el,{offset:0,duration:1.5});}}}>Explore my work ↗</a><a href={config.contact.resume} download data-cursor="disable">Résumé ↓</a></div></div>
  <div className={`hero-avatar-slot${staticAvatar ? " avatar-static" : ""}`}><div className="mobile-photo"><img src="/images/avatar-fallback.svg" alt="AK developer monogram" loading="eager" fetchPriority="high" decoding="async"/></div>{children}</div>
  <div className="hero-scroll-cue" aria-hidden="true"><span/> SCROLL TO EXPLORE</div>
 </div></section>;
};
export default Landing;
