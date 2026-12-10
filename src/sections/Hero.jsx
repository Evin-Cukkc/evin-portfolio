import photo from '../assets/evin-profile.webp';
import useTyping from '../hooks/useTyping';
import {roles} from '../data/profile';
import {scrollTo} from '../hooks/scrollTo';
import {ArrowDown, ArrowUpRight, Code2, Command, MapPin, Download} from 'lucide-react';

export default function Hero() {
  const text=useTyping(roles);
  return (
<section id="home" className="hero section-wrap">
<div className="hero-copy">
<div className="availability">
<span className="pulse"/> AVAILABLE FOR LEARNING & COLLABORATION</div>
<p className="hero-greeting">Hello, world. I'm</p>
<h1>Evin Ryan<br/>
<span>Rey<span className="gold-dot">.</span>
</span>
</h1>
<p className="role-line" aria-label={roles.join(", ")}>
<span className="role-prefix" aria-hidden="true">/</span>
<span aria-hidden="true">{text}</span>
<span className="typing-caret" aria-hidden="true"/>
</p>
<p className="hero-description">Building digital experiences with curiosity, thoughtful design, and code. A student of Informatics Management who enjoys turning ideas into useful products.</p>
<div className="hero-buttons">
<button className="btn btn-primary" onClick={()=>scrollTo('projects')}>Explore my work <ArrowUpRight size={17}/>
</button>
<button className="btn btn-ghost" onClick={()=>scrollTo('contact')}>Get in touch <ArrowDown size={16}/>
</button>{__HAS_CV__?<a className="btn btn-ghost" href="/evin-ryan-rey-cv.pdf" download>Download CV <Download size={16}/>
</a>:<button className="btn btn-ghost" disabled>CV belum tersedia <Download size={16}/>
</button>}</div>
<div className="hero-meta">
<span>
<MapPin size={14}/> DELI SERDANG, ID</span>
<span>
<Code2 size={14}/> LEVEL: INTERMEDIATE</span>
</div>
</div>
<div className="hero-art">
<div className="art-orbit orbit-one"/>
<div className="art-orbit orbit-two"/>
<div className="art-index">01 <span>/ 07</span>
</div>
<div className="portrait-frame">
<img src={photo} width="800" height="1000" fetchpriority="high" alt="Foto profil Evin Ryan Rey"/>
<div className="portrait-label">
<span>EVIN RYAN REY</span>
<span>FIG. 001 — 2026</span>
</div>
</div>
<div className="art-stamp">
<Command size={20}/>
<span>DESIGN<br/>THINK. BUILD.</span>
</div>
<div className="vertical-note">INDEPENDENT MIND · CONTINUOUS LEARNING</div>
</div>
<a className="scroll-cue" href="#about" onClick={e=>{e.preventDefault();scrollTo('about')}}>
<span>SCROLL TO EXPLORE</span>
<div>
<ArrowDown size={15}/>
</div>
</a>
<div className="hero-bg-number">01</div>
</section>
  );
}
