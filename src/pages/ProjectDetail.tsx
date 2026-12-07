import {Link,useParams} from 'react-router-dom';
import {config} from '../config';
import {PortfolioHeader} from '../components/Navbar';
import './MyWorks.css';
export default function ProjectDetail(){
 const {id}=useParams();const project=config.projects.find(p=>p.id===id);
 if(!project)return <><PortfolioHeader active="work"/><main className="myworks-page case-study"><Link to="/myworks" className="back-button">← All works</Link><h1>Project not found</h1></main></>;
 return <><PortfolioHeader active="work"/><main className="myworks-page case-study case-v4"><Link to="/myworks" className="back-button">← All projects</Link>
  <header><p className="case-kicker">ENGINEERING CASE STUDY / {project.category}</p><h1>{project.title}<span>.</span></h1><h2 className="case-subtitle">{project.subtitle}</h2><p className="case-hook">{project.hook}</p><p>{project.description}</p></header>
  <div className="case-metrics">{project.metrics.map(m=><div key={m.label}><strong>{m.value}</strong><h3>{m.label}</h3>{m.note&&<p>{m.note}</p>}</div>)}</div>
  <figure className="case-figure"><img className="case-image" src={project.image} alt={`${project.title} system overview illustration`}/><figcaption>System overview · illustrative workflow, not a product screenshot</figcaption></figure>
  <section><p className="case-kicker">01 / THE PROBLEM</p><h2>What I set out to solve</h2><p>{project.problem}</p></section>
  <section><p className="case-kicker">02 / ARCHITECTURE</p><h2>How the pieces fit together</h2><div className="case-flow">{project.flow.map((f,i)=><span key={f}><small>{String(i+1).padStart(2,'0')}</small>{f}</span>)}</div><div className="case-tags">{project.technologies.map(t=><span key={t}>{t}</span>)}</div></section>
  <section><p className="case-kicker">03 / DESIGN DECISIONS</p><h2>Why I built it this way</h2><div className="case-decisions">{project.decisions.map((d,i)=><article key={d.title}><span className="case-kicker">0{i+1}</span><h3>{d.title}</h3><p>{d.body}</p></article>)}</div></section>
  <section><p className="case-kicker">04 / DEBUGGING & ITERATION</p><h2>A challenge worth solving</h2><div className="case-challenge"><p>{project.challenge}</p></div></section>
  <section><p className="case-kicker">05 / DELIVERY</p><h2>What I implemented</h2><ul>{project.highlights.map(h=><li key={h}>{h}</li>)}</ul><h3>How I verified it</h3><p>{project.verification}</p></section>
  <section><p className="case-kicker">06 / REFLECTION</p><h2>What I can claim — and what comes next</h2><div className="case-decisions"><article><h3>Known limitations</h3><p>{project.limitations}</p></article><article><h3>Next steps</h3><p>{project.nextSteps}</p></article></div></section>
  <div className="case-actions">{project.github&&<a href={project.github} className="back-button" target="_blank" rel="noreferrer">Source code ↗</a>}{project.demo&&<a href={project.demo} className="back-button" target="_blank" rel="noreferrer">Live demo ↗</a>}<a className="back-button" href={config.contact.github} target="_blank" rel="noreferrer">GitHub profile ↗</a><Link to="/myworks" className="back-button">Explore more work →</Link></div>
 </main></>;
}
