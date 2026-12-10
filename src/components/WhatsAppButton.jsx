import {whatsapp} from '../data/profile';
export default function WhatsAppButton(){
  return <a className="wa" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat via WhatsApp">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 21l1.7-5A9 9 0 1 1 8 19.3z"/><path fill="currentColor" stroke="none" d="M8.5 7.5l1.7-.2 1 2.4-.9 1.1c.7 1.4 1.7 2.4 3.2 3.1l1-1.1 2.3 1.1c0 1.4-1 2.2-2.2 2.2-3.2-.2-6.6-3.700-6.7-6.5 0-.9.2-1.600.6-2.100z"/></svg>
    <span aria-hidden="true">Chat WhatsApp</span></a>;
}
