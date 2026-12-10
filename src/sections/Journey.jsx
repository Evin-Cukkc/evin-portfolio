import SectionHead from '../components/SectionHead';

export default function Journey() {
  return (
<section id="journey" className="section-wrap section journey-section">
<SectionHead eyebrow="DEVELOPMENT JOURNEY" title={<>Progress over<br/>
<em>perfection.</em>
</>} sub="A learning path shaped by experimentation, building, and collaboration."/>
<div className="journey-track">
<div className="journey-item">
<span className="journey-no">01</span>
<div>
<span className="eyebrow">THE FOUNDATION</span>
<h3>Academic exploration</h3>
<p>Studying Informatics Management at AMIK ITMI and strengthening the fundamentals of computing and information systems.</p>
</div>
<span className="journey-tag">ONGOING</span>
</div>
<div className="journey-item">
<span className="journey-no">02</span>
<div>
<span className="eyebrow">HANDS-ON PRACTICE</span>
<h3>Learning by building</h3>
<p>Exploring web and application development through a growing set of personal projects, from digital platforms to mobile-focused experiences.</p>
</div>
<span className="journey-tag">IN PROGRESS</span>
</div>
<div className="journey-item">
<span className="journey-no">03</span>
<div>
<span className="eyebrow">COLLABORATION</span>
<h3>Building with a team</h3>
<p>Taking part in the Monetra team project and learning how collaborative development shapes a product.</p>
</div>
<span className="journey-tag">TEAM PROJECT</span>
</div>
<div className="journey-item">
<span className="journey-no">04</span>
<div>
<span className="eyebrow">WHAT'S NEXT</span>
<h3>Keep shipping, keep learning</h3>
<p>Continuing to improve problem-solving, code quality, and the ability to deliver useful digital experiences.</p>
</div>
<span className="journey-tag">ALWAYS</span>
</div>
</div>
</section>
  );
}
