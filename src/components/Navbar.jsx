import {useEffect, useState} from 'react';
import ThemeToggle from './ThemeToggle';
import {scrollTo} from '../hooks/scrollTo';
const nav=[['home','Home'],['about','About'],['skills','Skills'],['projects','Projects'],['journey','Journey'],['contact','Contact']];
import {ArrowUpRight, Menu, X} from 'lucide-react';

export default function Navbar() {
  const [mobileOpen,setMobileOpen]=useState(false);
  const [menuScrolled,setMenuScrolled]=useState(false);
  const [active,setActive]=useState('home');
  useEffect(()=>{
    const onScroll=()=>{setMenuScrolled(window.scrollY>24);let c='home';nav.forEach(([id])=>{if(document.getElementById(id)?.getBoundingClientRect().top<150)c=id});setActive(c)};
    const onKey=e=>e.key==='Escape'&&setMobileOpen(false);
    window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('keydown',onKey);onScroll();
    return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('keydown',onKey)};
  },[]);
  const go=id=>{scrollTo(id);setMobileOpen(false)};
  return (
<header className={`navbar ${menuScrolled?'scrolled':''}`}>
<a href="#home" className="brand" onClick={e=>{e.preventDefault();go('home')}}>
<span className="brand-mark">E<span>.</span>
</span>
<span>EVIN CUKKC<small>DEVELOPER PORTFOLIO</small>
</span>
</a>
<nav className={mobileOpen?'nav-links open':'nav-links'}>{nav.map(([id,label])=>
<a key={id} href={`#${id}`} className={active===id?'active':''} onClick={e=>{e.preventDefault();go(id)}}>{label}</a>)}</nav>
<div className="nav-actions">
<ThemeToggle/>
<a className="nav-cta" href="#contact" onClick={e=>{e.preventDefault();go('contact')}}>Let's talk <ArrowUpRight size={15}/>
</a>
<button className="icon-btn mobile-toggle" onClick={()=>setMobileOpen(v=>!v)} aria-label={mobileOpen?'Tutup navigasi':'Buka navigasi'} aria-expanded={mobileOpen}>{mobileOpen?<X/>:<Menu/>}</button>
</div>
</header>
  );
}
