import {useEffect, useState} from 'react';
const read=()=>{try{return localStorage.getItem('evin-theme')}catch{return null}};
export default function useTheme(){
  const [theme,setTheme]=useState(()=>document.documentElement.dataset.theme||'dark');
  useEffect(()=>{document.documentElement.dataset.theme=theme},[theme]);
  useEffect(()=>{
    const q=window.matchMedia('(prefers-color-scheme: light)');
    const f=e=>{if(!read())setTheme(e.matches?'light':'dark')};
    q.addEventListener('change',f);return()=>q.removeEventListener('change',f);
  },[]);
  const toggle=()=>{const next=theme==='dark'?'light':'dark';try{localStorage.setItem('evin-theme',next)}catch{}setTheme(next)};
  return [theme,toggle];
}
