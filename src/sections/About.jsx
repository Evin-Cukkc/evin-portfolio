import SectionHead from '../components/SectionHead';

export default function About() {
  return (
<section id="about" className="section-wrap section about-section">
<SectionHead eyebrow="A LITTLE ABOUT ME" title={<>Curiosity is my<br/>
<em>starting point.</em>
</>} sub="A student, a builder, and a work in progress."/>
<div className="about-grid">
<div className="about-quote">
<span className="quote-mark">“</span>
<blockquote>Ngaa ada yang perlu di ceritain, karena setiap detik manusia itu terus berubah ubah, dan itu Fakta</blockquote>
<span className="quote-caption">— EVIN RYAN REY / PERSONAL NOTE</span>
</div>
<div className="about-details">
<p className="body-large">I’m Evin Ryan Rey, also known as <strong>Evin Cukkc'S</strong>. I’m currently studying Informatics Management at AMIK ITMI while exploring the craft of building web and mobile applications.</p>
<p className="muted">I’m interested in how technology, structure, and visual decisions come together to create digital products. My portfolio reflects a learning journey through individual experiments and team collaboration.</p>
<div className="facts-grid">
<div>
<small>EDUCATION</small>
<b>AMIK ITMI</b>
</div>
<div>
<small>STUDY</small>
<b>Manajemen Informatika</b>
</div>
<div>
<small>SEMESTER</small>
<b>03</b>
</div>
<div>
<small>BASED IN</small>
<b>Batang Kuis, Indonesia</b>
</div>
<div>
<small>LEVEL</small>
<b>Intermediate</b>
</div>
<div>
<small>FOCUS</small>
<b>Full Stack Development</b>
</div>
</div>
</div>
</div>
</section>
  );
}
