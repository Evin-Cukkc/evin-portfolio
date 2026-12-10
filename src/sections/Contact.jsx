import {useRef, useState} from 'react';
import {email} from '../data/profile';
const endpoint=import.meta.env.VITE_FORMSPREE_ENDPOINT;
const fields=[['name','Your name','text'],['email','Email address','email'],['subject','Subject','text'],['message','Message','textarea']];
const notes={idle:endpoint?'':'Pesan belum terkirim sampai Anda mengirimnya dari aplikasi email.',loading:'',ok:'Pesan berhasil dikirim. Terima kasih!',fail:'Pesan gagal dikirim. Coba lagi atau hubungi lewat email di samping.'};
import {ArrowUpRight, Github, Instagram, Mail, Send, MessageCircle} from 'lucide-react';
import SectionHead from '../components/SectionHead';

export default function Contact() {
  const [form,setForm]=useState({name:'',email:'',subject:'',message:''});
  const [errors,setErrors]=useState({});
  const [status,setStatus]=useState('idle');
  const busy=useRef(false);
  const submit=async e=>{
    e.preventDefault();
    if(busy.current)return;
    const gotcha=e.target._gotcha.value;
    const er={};
    if(form.name.trim().length<2)er.name='Nama minimal 2 karakter.';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))er.email='Masukkan alamat email yang valid.';
    if(form.subject.trim().length<3)er.subject='Subjek minimal 3 karakter.';
    if(form.message.trim().length<10)er.message='Pesan minimal 10 karakter.';
    setErrors(er);
    if(Object.keys(er).length)return;
    if(!endpoint){
      window.location.href=`mailto:${email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Nama: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
      return;
    }
    busy.current=true;setStatus('loading');
    try{
      const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...form,_gotcha:gotcha}),signal:AbortSignal.timeout?.(15000)});
      if(!r.ok)throw new Error();
      setStatus('ok');setForm({name:'',email:'',subject:'',message:''});
    }catch{setStatus('fail')}
    finally{busy.current=false}
  };
  return (
<section id="contact" className="section-wrap section contact-section">
<div className="contact-intro">
<SectionHead eyebrow="GET IN TOUCH" title={<>Have an idea?<br/>
<em>Let's connect.</em>
</>} sub="Open to conversations, learning opportunities, and meaningful collaborations."/>
<div className="contact-links">
<a href="mailto:evincukkc@gmail.com">
<span className="contact-icon">
<Mail size={18}/>
</span>
<span>
<small>EMAIL</small>
<b>evincukkc@gmail.com</b>
</span>
<ArrowUpRight size={17}/>
</a>
<a href="https://wa.me/62895383074984" target="_blank" rel="noreferrer">
<span className="contact-icon">
<MessageCircle size={18}/>
</span>
<span>
<small>WHATSAPP</small>
<b>+62 895-3830-74984</b>
</span>
<ArrowUpRight size={17}/>
</a>
<a href="https://github.com/Evin-Cukkc" target="_blank" rel="noreferrer">
<span className="contact-icon">
<Github size={18}/>
</span>
<span>
<small>GITHUB</small>
<b>github.com/Evin-Cukkc</b>
</span>
<ArrowUpRight size={17}/>
</a>
<a href="https://instagram.com/herewithvinn" target="_blank" rel="noreferrer">
<span className="contact-icon">
<Instagram size={18}/>
</span>
<span>
<small>INSTAGRAM</small>
<b>@herewithvinn</b>
</span>
<ArrowUpRight size={17}/>
</a>
</div>
</div>
<div className="contact-form-wrap">
<div className="form-heading">
<span className="eyebrow">SEND A MESSAGE</span>
<span className="form-mark">
<Send size={17}/>
</span>
</div>
<form onSubmit={submit} noValidate>{fields.map(([k,label,type])=>{const Tag=type==='textarea'?'textarea':'input';return <label key={k}>{label}<Tag name={k} type={Tag==='input'?type:undefined} rows={Tag==='textarea'?4:undefined} value={form[k]} aria-invalid={!!errors[k]} aria-describedby={errors[k]?`err-${k}`:undefined} onChange={e=>setForm({...form,[k]:e.target.value})}/>{errors[k]&&<span className="field-error" id={`err-${k}`}>{errors[k]}</span>}</label>})}<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" hidden/>
<button className="btn btn-primary submit-btn" type="submit" disabled={status==='loading'}>{status==='loading'?<>
<span className="spinner" aria-hidden="true"/> Mengirim…</>:endpoint?'Kirim pesan':'Buka di aplikasi email'}</button>
<p className="form-note" role="status">{notes[status]}</p>
</form>
</div>
</section>
  );
}
