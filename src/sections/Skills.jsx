import {ArrowUpRight, Code2, Sparkles} from 'lucide-react';
import SectionHead from '../components/SectionHead';

export default function Skills() {
  return (
<section id="skills" className="section-wrap section skills-section">
<SectionHead eyebrow="THE TOOLKIT" title={<>Tools for turning<br/>
<em>ideas into reality.</em>
</>} sub="Technologies and areas I’m currently learning and working with."/>
<div className="skills-layout">
<div className="skill-feature">
<div className="feature-icon">
<Code2 size={28}/>
</div>
<span className="eyebrow">CORE INTEREST</span>
<h3>Development<br/>with intent.</h3>
<p>I keep building, testing, and refining my understanding of software development through hands-on projects.</p>
<div className="feature-line">
<span>LEARNING NEVER STOPS</span>
<Sparkles size={16}/>
</div>
</div>
<div className="skill-groups">
<div className="skill-group">
<div className="skill-title">
<span>01 / LANGUAGES</span>
<small>FOUNDATION</small>
</div>
<div className="skill-chips">{['HTML','CSS','JavaScript','Java','Kotlin'].map(s=>
<span className="skill-chip" key={s}>{s}</span>)}</div>
</div>
<div className="skill-group">
<div className="skill-title">
<span>02 / DEVELOPMENT</span>
<small>AREAS OF INTEREST</small>
</div>
<div className="skill-chips">{['Frontend Development','Backend Development','Full Stack Development','UI / UX Design','Debugging','System Analysis'].map(s=>
<span className="skill-chip" key={s}>{s}</span>)}</div>
</div>
<div className="skill-group">
<div className="skill-title">
<span>03 / TOOL</span>
<small>WORKSPACE</small>
</div>
<div className="tool-row">
<div className="tool-logo">⌘</div>
<div>
<b>Visual Studio Code</b>
<small>Code editor</small>
</div>
<ArrowUpRight size={16}/>
</div>
</div>
<p className="skill-note">Frameworks, libraries, databases, and proficiency scores are intentionally omitted until individually confirmed.</p>
</div>
</div>
</section>
  );
}
