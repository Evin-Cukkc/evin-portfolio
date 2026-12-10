import {AtSign, Github, Instagram} from 'lucide-react';

export default function Footer() {
  return (
<footer className="footer">
<div className="footer-top">
<a href="#home" className="brand">
<span className="brand-mark">E<span>.</span>
</span>
<span>EVIN CUKKC<small>FULL STACK DEVELOPER</small>
</span>
</a>
<p>Thoughtfully made, continuously evolving.</p>
<div className="footer-social">
<a href="https://github.com/Evin-Cukkc" aria-label="GitHub">
<Github/>
</a>
<a href="https://instagram.com/herewithvinn" aria-label="Instagram">
<Instagram/>
</a>
<a href="mailto:evincukkc@gmail.com" aria-label="Email">
<AtSign/>
</a>
</div>
</div>
<div className="footer-bottom">
<span>© {new Date().getFullYear()} EVIN RYAN REY. ALL RIGHTS RESERVED.</span>
<span>DESIGNED & BUILT WITH CURIOSITY <span className="gold-dot">✳</span>
</span>
</div>
</footer>
  );
}
