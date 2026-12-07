import { Link } from 'react-router-dom';
import type { Project } from '../config';
import './styles/ProjectCard.css';
export default function ProjectCard({project,index}:{project:Project;index:number}) {
 return <article className="selected-card">
  <Link className="selected-visual" to={project.link} aria-label={`Explore ${project.title}`} data-cursor="disable"><img src={project.image} alt={`${project.title} system overview illustration`} loading="lazy"/><span>0{index+1} / SYSTEM OVERVIEW</span></Link>
  <div className="selected-body"><p className="selected-eyebrow">{project.category}</p><h3>{project.title}</h3><p className="selected-subtitle">{project.subtitle}</p><p className="selected-summary">{project.hook}</p>
  <div className="selected-metrics">{project.metrics.slice(0,2).map(m=><div key={m.label}><strong>{m.value}</strong><span>{m.label}</span>{m.note&&<small>{m.note.replace("; not a universal accuracy claim","")}</small>}</div>)}</div>
  <div className="selected-tags">{project.technologies.slice(0,6).map(t=><span key={t}>{t}</span>)}</div><Link className="selected-link" to={project.link} data-cursor="disable">Read case study <span aria-hidden="true">↗</span></Link></div>
 </article>;
}
