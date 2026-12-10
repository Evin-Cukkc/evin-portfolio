import {useEffect, useState} from 'react';
import {useReducedMotion} from 'framer-motion';
export default function useTyping(words){
  const reduce=useReducedMotion();
  const [s,set]=useState({i:0,n:0,del:false});
  useEffect(()=>{
    if(reduce)return;
    const len=words[s.i].length;
    const full=!s.del&&s.n===len;
    const t=setTimeout(()=>set(full?{...s,del:true}:s.del&&s.n===0?{i:(s.i+1)%words.length,n:0,del:false}:{...s,n:s.n+(s.del?-1:1)}),full?1600:s.del?35:70);
    return()=>clearTimeout(t);
  },[s,reduce,words]);
  return reduce?words[0]:words[s.i].slice(0,s.n);
}
