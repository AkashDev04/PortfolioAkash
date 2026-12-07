import {useEffect,useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {config} from '../config';
import './styles/BeyondCode.css';
gsap.registerPlugin(ScrollTrigger);
export default function BeyondCode(){
 const root=useRef<HTMLElement>(null);
 useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.context(()=>{gsap.fromTo('.beyond-card',{opacity:0,y:35},{opacity:1,y:0,stagger:.14,duration:.7,ease:'power3.out',scrollTrigger:{trigger:root.current,start:'top 78%',once:true}});},root);return()=>ctx.revert();},[]);
 return <section id="achievements" ref={root} className="beyond-section section-container"><div className="beyond-kicker">06 / BEYOND THE CODE</div><h2>Beyond <span>the code.</span></h2><p className="beyond-intro">Engineering is also about how you think, collaborate and keep improving.</p><div className="beyond-grid">{config.achievements.map(a=><article className="beyond-card" key={a.label}><strong>{a.value}</strong><h3>{a.label}</h3><p>{a.description}</p></article>)}</div><a className="beyond-link" href={config.contact.leetcode} target="_blank" rel="noreferrer" data-cursor="disable">Explore my LeetCode profile ↗</a></section>;
}
