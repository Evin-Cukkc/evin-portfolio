import ProjectVisual from './ProjectVisual';
import {ArrowUpRight, ExternalLink} from 'lucide-react';
import {motion} from 'framer-motion';

export default function ProjectCard({project:p,onOpen}) {
  return (
<motion.article layout initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.35}} className="project-card">
<button className="project-open" onClick={()=>onOpen(p)} aria-label={`Detail ${p.name}`}>
<ProjectVisual project={p}/>
<div className="project-info">
<div className="project-kicker">
<span>{p.category}</span>
<span>{p.kind==='Team Projects'?'COLLAB':'SOLO'}</span>
</div>
<div className="project-name-row">
<h3>{p.name}</h3>
<span className="round-arrow">
<ArrowUpRight size={17}/>
</span>
</div>
<p>{p.description}</p>
<div className="project-foot">
<span>{p.status}</span>
<span>VIEW DETAILS</span>
</div>
</div>
</button>
<a className="live-link" href={p.url} target="_blank" rel="noreferrer">LIVE DEMO <ExternalLink size={13}/>
</a>
</motion.article>
  );
}
