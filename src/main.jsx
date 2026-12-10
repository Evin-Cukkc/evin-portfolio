import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {MotionConfig} from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BackToTop from './components/BackToTop';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Education from './sections/Education';
import Projects from './sections/Projects';
import Journey from './sections/Journey';
import Contact from './sections/Contact';
import './styles/index.css';

createRoot(document.getElementById('root')).render(
<StrictMode><MotionConfig reducedMotion="user"><div className="site-shell">
<Navbar/>
<main><Hero/><About/><Skills/><Education/><Projects/><Journey/><Contact/></main>
<Footer/><BackToTop/><WhatsAppButton/>
</div></MotionConfig></StrictMode>);
