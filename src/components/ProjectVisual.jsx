import {projects} from '../data/projects';
import {ArrowUpRight, Coffee, Smartphone, Eye, Layers, Fingerprint, Wallet, Code2} from 'lucide-react';

const shots=import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp}',{eager:true,query:'?url',import:'default'});

export default function ProjectVisual({project}) {
  const icons={library:Layers,cafe:Coffee,finance:Wallet,portal:Fingerprint,secret:Eye,attendance:Smartphone,monetra:Wallet};const Icon=icons[project.visual]||Code2;
  const shot=Object.entries(shots).find(([path])=>path.split('/').pop().split('.')[0]===project.id)?.[1];
  if(shot) return <div className="project-visual"><img src={shot} alt={`Tampilan ${project.name}`} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top"/></div>;
  return (
<div className={`project-visual ${project.visual}`}>
<div className="visual-grid"/>
<div className="visual-top">
<span>EV / WORKS</span>
<span>0{projects.indexOf(project)+1}</span>
</div>
<div className="visual-center">
<Icon size={46} strokeWidth={1.15}/>
<b>{project.name}</b>
<small>{project.type}</small>
</div>
<div className="visual-bottom">
<span>SELECTED PROJECT</span>
<ArrowUpRight size={16}/>
</div>
</div>
  );
}
