import {useEffect, useRef} from 'react';
import ProjectVisual from './ProjectVisual';
import {ExternalLink, X} from 'lucide-react';
import {motion} from 'framer-motion';

export default function ProjectModal({project,onClose}) {
  const box=useRef(null);
  useEffect(()=>{
    const last=document.activeElement;
    const items=()=>box.current.querySelectorAll('button,a[href]');
    items()[0].focus();
    const key=e=>{
      if(e.key==='Escape')return onClose();
      if(e.key!=='Tab')return;
      const list=items(),first=list[0],end=list[list.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();end.focus()}
      else if(!e.shiftKey&&document.activeElement===end){e.preventDefault();first.focus()}
    };
    document.addEventListener('keydown',key);document.body.style.overflow='hidden';
    return()=>{document.removeEventListener('keydown',key);document.body.style.overflow='';last?.focus()};
  },[onClose]);
  return (
<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>e.target===e.currentTarget&&onClose()}>
<motion.div ref={box} role="dialog" aria-modal="true" aria-labelledby="modal-title" className="project-modal" initial={{y:28,opacity:0,scale:.98}} animate={{y:0,opacity:1,scale:1}} exit={{y:20,opacity:0}}>
<button className="icon-btn modal-close" onClick={onClose} aria-label="Tutup">
<X/>
</button>
<ProjectVisual project={project}/>
<div className="modal-content">
<span className="eyebrow">{project.category} · {project.kind}</span>
<h3 id="modal-title">{project.name}</h3>
<p>{project.description}</p>
<p>{project.detail}</p>
<div className="detail-grid">
<div>
<small>ROLE</small>
<b>{project.role}</b>
</div>
<div>
<small>STATUS</small>
<b>{project.status}</b>
</div>
<div>
<small>TECHNOLOGY</small>
<b>{project.stack.join(' · ')}</b>
</div>
</div>
<a className="btn btn-primary" href={project.url} target="_blank" rel="noreferrer">Open live project <ExternalLink size={16}/>
</a>
</div>
</motion.div>
</motion.div>
  );
}
