"use client"
import {useState,useRef,useEffect} from 'react'
import {ArrowUpRight,Menu,X,Phone,MessageCircle,ArrowUp,Globe2} from 'lucide-react'
import {Journey} from './Journey'
import {site} from '../config/site'
import Content from './Content'
import Sound from './Sound'
import {Inside} from './Inside'
import {routes} from './routes'
const ids=['studio','services','villa','process','work','cost','contact']
const labels=[
 ['About us','Services','Villa','Process','Projects','Estimate','Contact us','Menu','Call','Free Quote'],
 ['අප ගැන','සේවා','නිවස','ක්‍රියාවලිය','ව්‍යාපෘති','ඇස්තමේන්තුව','මිල ගණන් විමසන්න','මෙනුව','අමතන්න','මිල ගණන්'],
 ['எங்களை பற்றி','சேவைகள்','வீடு','செயல்முறை','திட்டங்கள்','மதிப்பீடு','இலவச மதிப்பீடு','பட்டி','அழைப்பு','மதிப்பீடு']
]
function Brand(){return <a className="logo" href={routes.home} aria-label="AFA Construction home"><svg viewBox="0 0 62 46" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M2 41 22 5l20 36H31L22 24l-9 17H2Zm29-21L40 5l20 36H48L39 24l-4 7M1 45h60"/></svg><b>AFA<small>Construction</small></b></a>}
export default function Site({page}:{page:'home'|'about'|'contact'}){
 const home=page==='home'
 const contact=page==='contact'?'#contact':routes.contact
 const target=(i:number)=>i===0?routes.about:i===6?contact:(home?'':routes.home)+'#'+ids[i]
 const [lang,setLang]=useState(0), [scroll,setScroll]=useState(false),[away,setAway]=useState(false)
 const menu=useRef<HTMLDialogElement>(null),cursor=useRef<HTMLDivElement>(null)
 const t=labels[lang],call=site.phone?'tel:'+site.phone:contact,wa=site.whatsapp?'https://wa.me/'+site.whatsapp:contact
 useEffect(()=>{
  try{setLang(Number(sessionStorage.getItem('afa-lang'))||0)}catch{}
  let prev=scrollY
  function move(){setScroll(scrollY>40);if(Math.abs(scrollY-prev)>3){setAway(scrollY>prev&&scrollY>70);prev=scrollY}}
  move();addEventListener('scroll',move,{passive:true})
  const wide=matchMedia('(min-width:1024px) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
  let lenis:import('lenis').default|undefined,dead=false
  if(wide.matches)import('lenis').then(({default:Lenis})=>{if(!dead)lenis=new Lenis({autoRaf:true,lerp:.13,smoothWheel:true,prevent:n=>!!n.closest('dialog')})})
  let magnetic:HTMLElement|null=null
  function hover(e:PointerEvent){
   if(!wide.matches||!cursor.current)return
   const ring=cursor.current,el=e.target as HTMLElement
   ring.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)'
   ring.classList.toggle('grow',!!el.closest('a,button,summary,input'))
   ring.innerText=el.closest('.compare')?'Drag':el.closest('.project')?'View':''
   const btn=el.closest<HTMLElement>('.cta')
   if(magnetic&&magnetic!==btn)magnetic.style.translate=''
   if(btn){const r=btn.getBoundingClientRect();btn.style.translate=((e.clientX-r.left-r.width/2)*.09)+'px '+((e.clientY-r.top-r.height/2)*.13)+'px'}
   magnetic=btn
  }
  addEventListener('pointermove',hover)
  return ()=>{dead=true;lenis?.destroy();removeEventListener('scroll',move);removeEventListener('pointermove',hover)}
 },[])
 const langs=<div className="langs">{['EN','සිංහල','தமிழ்'].map((s,i)=><button key={s} aria-pressed={lang===i} onClick={()=>{setLang(i);try{sessionStorage.setItem('afa-lang',String(i))}catch{}}}>{s}</button>)}</div>
 return <><a href={home?'#studio':'#main'} className="skip">{home?'Skip tour':'Skip to content'}</a><div className="cursor" ref={cursor}/>
 <header className={scroll?'scrolled':''}><Brand/><nav>{[0,1,4,5].map(i=><a key={i} href={target(i)} aria-current={i===0&&page==="about"?"page":undefined}>{t[i]}</a>)}</nav><div>
 <Sound/><button className="deskLang" aria-label="Languages" onClick={()=>menu.current?.showModal()}><Globe2/> {['EN','සි','த'][lang]}</button>
 <a href={contact} className="cta">{t[6]} <ArrowUpRight/></a><button className="menuBtn" onClick={()=>menu.current?.showModal()}>{t[7]} <Menu/></button></div></header>
 <dialog ref={menu} className="menu" aria-label="Navigation" data-lenis-prevent><div className="row">{langs}<button aria-label="Close menu" onClick={()=>menu.current?.close()}><X/></button></div>
 <nav onClick={()=>menu.current?.close()}>{!home&&<a href={routes.home}><small>00</small>Home<ArrowUpRight/></a>}{ids.map((id,i)=><a href={target(i)} key={id}><small>0{i+1}</small>{t[i]}<ArrowUpRight/></a>)}</nav>
 <div className="actions" onClick={()=>menu.current?.close()}><a className="btn glass" href={call}>{t[8]}</a><a className="btn glass" href={wa}>WhatsApp</a></div></dialog>
 <main id="main">{home?<><Journey lang={lang}/><Content lang={lang}/></>:<Inside about={page==='about'} lang={lang}/>}</main>
 <footer><Brand/><a href="#main" className="btn">Back to top <ArrowUp/></a><div className="display">AFA Construction</div><div className="row"><small>© 2026 AFA Construction. Sri Lanka.</small><a href={routes.about}>About us</a><a href={(home?'':routes.home)+'#work'}>Projects</a><a href={contact}>Contact us</a>{site.socials.map(s=><a key={s.url} href={s.url}>{s.label}</a>)}</div></footer>
 <div className={'mobileBar '+(away?'away':'')}><a href={call}><Phone/>{t[8]}</a><a href={wa}><MessageCircle/>WhatsApp</a><a className="cta" href={contact}>{t[9]} <ArrowUpRight/></a></div></>
}
