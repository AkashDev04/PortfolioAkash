import {Link} from 'react-router-dom';
import {config} from '../config';
import ProjectCard from '../components/ProjectCard';
import {PortfolioHeader} from '../components/Navbar';
import './MyWorks.css';
export default function MyWorks(){return <><PortfolioHeader active="work"/><main className="myworks-page project-index"><div className="myworks-header"><Link to="/" className="back-button">← Back to home</Link><p className="case-kicker">PROJECT INDEX</p><h1>Selected <span>work.</span></h1><p>Explore the problems, the engineering decisions and the evidence behind each project.</p></div><div className="project-index-grid">{config.projects.map((p,i)=><ProjectCard key={p.id} project={p} index={i}/>)}</div></main></>;}
