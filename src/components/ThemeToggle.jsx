import {Moon, Sun} from 'lucide-react';
import useTheme from '../hooks/useTheme';
export default function ThemeToggle(){
  const [theme,toggle]=useTheme();
  return <button className="icon-btn theme-btn" onClick={toggle} aria-label={theme==='dark'?'Aktifkan mode terang':'Aktifkan mode gelap'}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button>;
}
