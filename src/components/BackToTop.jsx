import {scrollTo} from '../hooks/scrollTo';
import {ArrowUpRight} from 'lucide-react';

export default function BackToTop() {
  return (
<button className="back-top" onClick={()=>scrollTo('home')} aria-label="Kembali ke atas">
<ArrowUpRight size={18}/>
</button>
  );
}
