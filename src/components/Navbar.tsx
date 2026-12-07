import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';
import Lenis from 'lenis';
import { config } from '../config';
import { useLoading } from '../context/LoadingProvider';
import './styles/Navbar.css';

gsap.registerPlugin(ScrollTrigger);
export let lenis: Lenis | null = null;
const links = [['about','About'],['work','Work'],['experience','Experience'],['skills','Skills'],['contact','Contact']];
export function PortfolioHeader({home=false,active='',onNavigate}:{home?:boolean;active?:string;onNavigate?:(id:string)=>void}) {
 return <header className="header recruiter-header"><nav className="recruiter-nav" aria-label="Main navigation">
   <a className="recruiter-brand" href={home?'#landingDiv':'/'} data-cursor="disable" onClick={e=>{if(home&&onNavigate){e.preventDefault();onNavigate('landingDiv');}}}>AK<span>.</span></a>
   <div className="recruiter-nav-links">{links.map(([id,label])=><a key={id} href={`${home?'':'/'}#${id}`} aria-current={active===id?'location':undefined} data-cursor="disable" onClick={e=>{if(home&&onNavigate){e.preventDefault();onNavigate(id);}}}>{label}</a>)}</div>
   <a className="recruiter-resume" href={config.contact.resume} target="_blank" rel="noreferrer" data-cursor="disable">Résumé ↗</a>
 </nav></header>;
}
export default function Navbar(){
 const [active,setActive]=useState('');const {isLoading}=useLoading();
 useEffect(()=>{
  const scroller=new Lenis({duration:1.7,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),orientation:'vertical',gestureOrientation:'vertical',smoothWheel:!window.matchMedia('(prefers-reduced-motion: reduce)').matches,wheelMultiplier:1.7,touchMultiplier:2,infinite:false});
  lenis=scroller;scroller.stop();let frame=0;
  const raf=(time:number)=>{scroller.raf(time);frame=requestAnimationFrame(raf);};frame=requestAnimationFrame(raf);
  const resize=()=>scroller.resize();
  const update=()=>{const mark=window.innerHeight*.36;const reached=['landingDiv','about','experience','work','skills','achievements','contact'].filter(id=>(document.getElementById(id)?.getBoundingClientRect().top??Infinity)<=mark);setActive(reached[reached.length-1]??'');};
  window.addEventListener('resize',resize);window.addEventListener('scroll',update,{passive:true});update();
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resize);window.removeEventListener('scroll',update);scroller.destroy();if(lenis===scroller)lenis=null;};
 },[]);
 const navigate=(id:string)=>{const target=document.getElementById(id);if(!target)return;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(lenis){lenis.start();lenis.scrollTo(target,{offset:id==='landingDiv'?0:-85,duration:reduced?0:1.5,immediate:reduced});}else target.scrollIntoView({behavior:reduced?'instant':'smooth'});};
 useEffect(()=>{if(isLoading)return;lenis?.start();const id=window.location.hash.slice(1);if(!id)return;const timer=window.setTimeout(()=>{ScrollTrigger.refresh();navigate(id);},250);return()=>window.clearTimeout(timer);},[isLoading]);
 return <><PortfolioHeader home active={active} onNavigate={navigate}/><div className="landing-circle1"/><div className="landing-circle2"/><div className="nav-fade"/></>;
}
