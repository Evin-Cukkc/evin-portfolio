const reveal={hidden:{opacity:0,y:24},show:{opacity:1,y:0,transition:{duration:.65,ease:[.22,1,.36,1]}}};
import {motion} from 'framer-motion';

export default function SectionHead({eyebrow,title,sub}) {
  return (
<motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{once:true,amount:.25}} className="section-head">
<span className="eyebrow">
<i/> {eyebrow}</span>
<h2>{title}</h2>{sub&&<p>{sub}</p>}</motion.div>
  );
}
