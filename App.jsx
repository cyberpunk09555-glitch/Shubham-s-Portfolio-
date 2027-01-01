import {useState,useEffect} from 'react';
import {motion,MotionConfig,useScroll,useTransform,useReducedMotion} from 'framer-motion';
import * as I from 'lucide-react';
import {C} from './config';

const nav=[['about','About me'],['art','My sketches'],['services','Digital services'],['security','Cybersecurity'],['projects','Selected projects'],['contact','Contact']];
const role='Sketch Artist | Freelancer | Cybersecurity Expert';
const go=id=>document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const Sec=({id,title,children})=><motion.section id={id} className="sec" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.05}}><h2 className="h">{title}</h2>{children}</motion.section>;
const Pic=({src,label,tall})=>src?<img src={src} alt={label} loading="lazy" className="w-full object-cover"/>:
 <div className={'grid place-items-center bg-[#15120e] text-[#C9A36A] '+(tall?'h-72':'h-44')}><div className="text-center text-sm"><I.Image className="mx-auto mb-2"/>Your image here</div></div>;

export default function App(){
 const [menu,setMenu]=useState(false),[view,setView]=useState(null),[service,setService]=useState(''),[msg,setMsg]=useState('');
 const reduce=useReducedMotion(),{scrollY}=useScroll(),y=useTransform(scrollY,[0,600],[0,reduce?0:90]);
 useEffect(()=>{const k=e=>e.key==='Escape'&&(setView(null),setMenu(false));addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
 const hire=s=>{setService(s);go('contact')};
 const send=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
  if(!d.name.trim()||!/^\S+@\S+\.\S+$/.test(d.email)||d.project.trim().length<10)return setMsg('Add your name, a valid email and at least 10 characters about the project.');
  if(d.phone&&!/^\+?[\d\s-]{8,15}$/.test(d.phone))return setMsg('Check the WhatsApp number.');
  const body=Object.entries(d).map(([k,v])=>k+': '+v).join('\n');
  location.href=`mailto:${C.email}?subject=${encodeURIComponent('Project inquiry: '+d.service)}&body=${encodeURIComponent(body)}`;
  setMsg('Your email app should open with a draft. Nothing is sent until you press send there. If it did not open, email '+C.email+'.')};
 const Insta=()=><a className="btn" href={C.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><I.Instagram size={20}/></a>;
 const Mail=()=><a className="btn" href={'mailto:'+C.email} aria-label="Email"><I.Mail size={20}/></a>;

 return <MotionConfig reducedMotion="user">
  <header className="sticky top-0 z-20 bg-[#090909ee] border-b border-[#c9a36a40]">
   <div className="max-w-6xl mx-auto flex justify-between items-center px-5 h-16">
    <button className="d text-2xl text-[#C9A36A]" onClick={()=>go('top')}>{C.name}</button>
    <button className="lg:hidden p-3" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<I.X/>:<I.Menu/>}</button>
    <nav className={(menu?'flex':'hidden')+' lg:flex absolute lg:static top-16 inset-x-0 flex-col lg:flex-row bg-[#090909] gap-1 px-5'}>
     {nav.map(([id,n])=><button key={id} className="py-3 px-2 text-left text-sm" onClick={()=>{setMenu(false);go(id)}}>{n}</button>)}</nav>
   </div></header>

  <main id="top">
   <section className="max-w-6xl mx-auto px-5 pt-6 pb-14 text-center">
    <div className="relative h-[410px] sm:h-[560px] overflow-hidden">
     <motion.svg style={{y}} aria-hidden viewBox="0 0 1000 330" className="absolute inset-x-0 top-6 w-full"><text x="10" y="290" textLength="980" lengthAdjust="spacingAndGlyphs" fontSize="300" fill="#E8D4B8" style={{fontFamily:'Anton,Impact,sans-serif'}}>PORTFOLIO</text></motion.svg>
     <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,#c9a36a30,transparent_55%)]"/>
     <motion.img initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1.2}} src={C.profileImage} alt={'Portrait of '+C.name} className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[88%] max-w-none"/>
    </div>
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
     {C.available&&<p className="text-sm mt-3"><span className="inline-block w-2 h-2 rounded-full bg-[#C9A36A] shadow-[0_0_12px_#C9A36A] mr-2"/>Available for work</p>}
     <p className="d text-3xl text-[#C9A36A] mt-3">{C.name}</p>
     <h1 className="text-4xl sm:text-6xl my-3">Creative mind.<br/>Digital expertise.</h1>
     <p className="font-semibold text-sm">{role}</p>
     <p className="max-w-xl mx-auto my-5">I transform ideas into beautiful artwork, powerful digital experiences and secure technology solutions.</p>
     <div className="flex flex-wrap gap-3 justify-center"><button className="btn gold" onClick={()=>go('hire')}>HIRE ME</button><button className="btn" onClick={()=>go('art')}>EXPLORE MY WORK</button><Insta/><Mail/></div>
    </motion.div></section>

   <section className="sec"><h2 className="h">Table of contents</h2><div className="grid sm:grid-cols-2 border border-[#C9A36A] p-3 gap-x-8">
    {nav.map(([id,n],i)=><button key={id} onClick={()=>go(id)} className="flex gap-5 items-center py-3 border-b border-[#c9a36a40] text-left"><span className="d text-3xl text-[#C9A36A]">0{i+1}</span>{n}</button>)}</div></section>

   <Sec id="about" title="About me"><div className="grid md:grid-cols-2 gap-8 items-center">
    <img src={C.profileImage} alt={C.name} loading="lazy" className="w-full max-w-sm mx-auto border-b border-[#C9A36A]"/>
    <div className="space-y-5 leading-8">
     <p>I’m {C.name}, and I work where art meets technology. A sketchbook trains me to observe closely; the web lets me turn what I see into things people can use; cybersecurity keeps me asking how they could break.</p>
     <p><b>My creative path</b> runs from pencil and charcoal to digital illustration and interface design.</p>
     <p><b>How I work:</b> listen first, keep it simple, respect the details, and only test systems I have permission to test.</p>
     <p><b>Interests:</b> portraiture, web design, Linux, networking and defensive security.</p></div></div></Sec>

   <Sec id="art" title="My sketches">
    <div className="columns-2 md:columns-3 gap-4">{C.art.map((a,i)=>
     <button key={a.title} onClick={()=>setView(a)} className="block w-full mb-4 break-inside-avoid border border-[#c9a36a40] overflow-hidden text-left hover:scale-[1.02] transition"><Pic src={a.image} label={a.title} tall={i%2===0}/><div className="p-3"><h3>{a.title}</h3></div></button>)}</div>
    <button className="btn gold mt-4" onClick={()=>hire('Artwork')}>ORDER YOUR CUSTOM SKETCH</button></Sec>

   <Sec id="services" title="Digital services"><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{C.services.map(([icon,t,d])=>{const Icon=I[icon];
    return <div key={t} className="card"><Icon className="text-[#C9A36A] mb-3"/><h3 className="text-xl">{t}</h3><p className="my-3 text-sm">{d}</p><button className="btn" onClick={()=>hire('Digital work')}>Ask about this</button></div>})}</div></Sec>

   <Sec id="security" title="Security is not optional.">
    <div className="card font-mono text-sm mb-6" aria-hidden><p>$ scope --check written-permission</p><p>$ assess --lab-first --report-findings</p><p className="text-[#C9A36A]">$ defend <span className="animate-pulse">▌</span></p></div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">{C.security.map(s=><div key={s} className="card"><I.Shield className="text-[#C9A36A] mb-2"/>{s}</div>)}</div>
    <p className="mt-5 text-sm">Tools: Linux, Nmap, Wireshark, Burp Suite, Termux. Security work is done only with the owner’s written authorization.</p></Sec>

   <Sec id="skills" title="Skills and tools"><div className="grid md:grid-cols-3 gap-4">{Object.entries(C.skills).map(([g,l])=><div key={g} className="card"><h3 className="text-xl mb-3">{g}</h3><ul>{l.map(x=>{const [n,v]=[].concat(x);
    return <li key={n} className="py-2"><span className="flex gap-2 items-center"><I.Sparkle size={14} className="text-[#C9A36A]"/>{n}</span>{v!=null&&<div className="h-1 bg-[#C9A36A] mt-1" style={{width:v+'%'}}/>}</li>})}</ul></div>)}</div></Sec>

   <Sec id="projects" title="Selected projects"><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{C.projects.map((p,i)=><article key={p.title} className="card hover:-translate-y-1 transition"><Pic src={p.image} label={p.title}/><p className="text-xs mt-3 text-[#C9A36A]">0{i+1} {p.category}</p><h3 className="text-xl">{p.title}</h3><p className="text-sm my-2">{p.description}</p><p className="text-xs mb-3">{p.tech}</p><button className="btn" onClick={()=>p.link?open(p.link,'_blank','noopener'):setView(p)}>View project</button></article>)}</div></Sec>

   <Sec id="reviews" title="Testimonials"><div className="grid md:grid-cols-2 gap-4">{['artwork','website'].map(x=><div key={x} className="card"><b className="text-[#C9A36A]">Sample placeholder</b><p className="mt-2">A real client’s feedback about their {x} will go here.</p></div>)}</div></Sec>

   <Sec id="hire" title="Hire me"><div className="grid md:grid-cols-3 gap-4">{Object.entries(C.hire).map(([t,l])=><div key={t} className="card"><h3 className="text-2xl mb-3">{t}</h3><ul className="mb-4">{l.map(x=><li key={x} className="py-1">{x}</li>)}</ul><button className="btn gold" onClick={()=>hire(t)}>Start an inquiry</button></div>)}</div></Sec>

   <Sec id="contact" title="Let’s create something amazing."><div className="grid md:grid-cols-2 gap-8">
    <div><p className="d text-2xl">{C.name}</p><a className="block py-3 break-all underline" href={'mailto:'+C.email}>{C.email}</a><a className="block py-3 underline" href={C.instagramUrl} target="_blank" rel="noreferrer">@{C.instagram}</a>
     <div className="flex flex-wrap gap-3 mt-3"><Mail/><Insta/>{[['WhatsApp',C.whatsapp&&'https://wa.me/'+C.whatsapp],['LinkedIn',C.linkedin],['GitHub',C.github]].map(([n,u])=>u?<a key={n} className="btn" href={u} target="_blank" rel="noreferrer">{n}</a>:<span key={n} className="btn opacity-50">{n}: coming soon</span>)}</div></div>
    <form noValidate onSubmit={send} className="space-y-3">
     {[['name','Full name','text'],['email','Email','email'],['phone','WhatsApp number','tel']].map(([n,l,t])=><label key={n} className="block text-sm">{l}<input name={n} type={t}/></label>)}
     <label className="block text-sm">Service required<select name="service" value={service||'Artwork'} onChange={e=>setService(e.target.value)}>{Object.keys(C.hire).map(x=><option key={x}>{x}</option>)}</select></label>
     <label className="block text-sm">Budget<input name="budget"/></label>
     <label className="block text-sm">Project description<textarea name="project" rows="4"/></label>
     <button className="btn gold">Open email draft</button><p role="status" className="text-sm">{msg}</p></form></div></Sec>
  </main>

  <footer className="sec text-center"><h2 className="h">Let’s build something extraordinary.</h2><p className="d text-2xl">{C.name}</p><p className="text-sm">{role}</p>
   <div className="flex flex-wrap justify-center gap-4 my-5">{nav.map(([id,n])=><button key={id} onClick={()=>go(id)}>{n}</button>)}</div>
   <div className="flex justify-center gap-3"><Mail/><Insta/><button className="btn" onClick={()=>go('top')}><I.ArrowUp size={18}/>Back to top</button></div><p className="text-xs mt-6">© {new Date().getFullYear()} {C.name}</p></footer>

  {view&&<div role="dialog" aria-modal="true" aria-label={view.title} className="fixed inset-0 z-30 bg-black/95 grid place-items-center p-5" onClick={()=>setView(null)}>
   <div className="w-full max-w-2xl max-h-full overflow-auto" onClick={e=>e.stopPropagation()}><button autoFocus className="btn mb-3" onClick={()=>setView(null)}><I.X size={18}/>Close</button><Pic src={view.image} label={view.title} tall/><h3 className="text-2xl mt-3">{view.title}</h3><p>{view.description}</p></div></div>}
 </MotionConfig>;
}
