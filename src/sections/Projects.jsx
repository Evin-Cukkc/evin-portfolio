import {useCallback, useState} from 'react';
import {AnimatePresence} from 'framer-motion';
import {projects} from '../data/projects';
import SectionHead from '../components/SectionHead';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
const groups={category:['All','Web Development','Application Development'],kind:['All','Individual Projects','Team Projects']};
export default function Projects(){
  const [filter,setFilter]=useState({category:'All',kind:'All'});
  const [selected,setSelected]=useState(null);
  const close=useCallback(()=>setSelected(null),[]);
  const visible=projects.filter(p=>Object.entries(filter).every(([k,v])=>v==='All'||p[k]===v));
  return (<section id="projects" className="section-wrap section projects-section">
    <SectionHead eyebrow="SELECTED WORKS / 2026" title={<>Things I’ve<br/><em>put into code.</em></>} sub="A collection of individual builds and one team collaboration. Open a project to see verified details."/>
    <div className="project-toolbar">
      {Object.entries(groups).map(([key,list])=><div className="filter-list" role="group" aria-label={key==='kind'?'Jenis proyek':'Kategori'} key={key}>
        {list.map(v=><button key={v} className={filter[key]===v?'filter active':'filter'} aria-pressed={filter[key]===v} onClick={()=>setFilter({...filter,[key]:v})}>{v}</button>)}
      </div>)}
      <span className="project-count" aria-live="polite">SHOWING {visible.length} / {projects.length}</span>
    </div>
    <div className="project-grid"><AnimatePresence initial={false}>{visible.map(p=><ProjectCard key={p.id} project={p} onOpen={setSelected}/>)}</AnimatePresence></div>
    {!visible.length&&<p role="status">Belum ada proyek untuk kombinasi filter ini.</p>}
    <div className="projects-bottom"><span>MORE IDEAS IN PROGRESS</span><span>END OF CURRENT SELECTION</span></div>
    <AnimatePresence>{selected&&<ProjectModal project={selected} onClose={close}/>}</AnimatePresence>
  </section>);
}
