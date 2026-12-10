import {GraduationCap} from 'lucide-react';
import SectionHead from '../components/SectionHead';

export default function Education() {
  return (
<section id="education" className="section-wrap section education-section">
<SectionHead eyebrow="EDUCATION" title={<>Learning the logic<br/>behind <em>technology.</em>
</>} sub="Current academic foundation."/>
<div className="education-card">
<div className="edu-icon">
<GraduationCap size={28}/>
</div>
<div className="edu-main">
<span className="eyebrow">CURRENT STUDY</span>
<h3>AMIK ITMI</h3>
<p>Manajemen Informatika</p>
<span className="edu-status">
<i/> Semester 3 · Ongoing</span>
</div>
<div className="edu-side">
<span>ACADEMIC PATH</span>
<b>INFORMATICS<br/>MANAGEMENT</b>
<small>DELI SERDANG, INDONESIA</small>
</div>
<div className="edu-watermark">ITMI</div>
</div>
</section>
  );
}
