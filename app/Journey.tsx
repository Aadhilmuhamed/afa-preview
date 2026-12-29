'use client'
import {routes,base} from './routes'
import {useEffect,useRef,useState} from 'react'
import {ArrowDown,ArrowRight,ArrowUpRight,ChevronLeft,ChevronRight,Pause,Play} from 'lucide-react'
import {site,chapters} from '../config/site'
const stops=[0,.15,.30,.45,.58,.74,.90]
const keys=[0,1,2,3,4,5,6,7]
const times=[0,.15,.30,.45,.525,.60,.74,.90]
const clamp=(n:number)=>Math.min(1,Math.max(0,n))
export function Journey({lang}:{lang:number}){
 const [part,setPart]=useState(-1),[load,setLoad]=useState(0),[playing,play]=useState(false)
 const area=useRef<HTMLElement>(null),canvas=useRef<HTMLCanvasElement>(null),bar=useRef<HTMLDivElement>(null)
 const go=(n:number)=>{
  const h=area.current!
  const progress=n<0?0:.10+.90*stops[n]
  window.scrollTo({top:h.offsetTop+(h.offsetHeight-h.children[0].clientHeight)*progress,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  play(false)
 }
 useEffect(()=>{
  const el=area.current!, c=canvas.current!, ctx=c.getContext('2d')!
  const mobile=innerWidth<768, conn=(navigator as Navigator & {connection?:{saveData:boolean,effectiveType:string}}).connection
  const lite=matchMedia('(prefers-reduced-motion: reduce)').matches||conn?.saveData||/2g/.test(conn?.effectiveType||'')
  const small=mobile||conn?.effectiveType==='3g', movie=site.frames&&!lite
  const frames=movie?(small?120:280):8
  const images=new Map<number,HTMLImageElement>()
  let pos=0,goal=0,raf=0,dead=false,loaded=0,trigger:{kill:()=>void}|undefined
  function drawFrame(i:number,alpha:number,scale:number){
   const im=images.get(i)
   if(!im?.naturalWidth)return
   const k=Math.max(c.width/im.naturalWidth,c.height/im.naturalHeight)*scale
   const w=im.naturalWidth*k,h=im.naturalHeight*k
   ctx.globalAlpha=alpha
   ctx.drawImage(im,(c.width-w)*(i===-1?.54:.5),(c.height-h)*.5,w,h)
  }
  function paint(){
   const p=clamp((pos-.1)/.9)
   let n=-1
   if(pos>=.075)stops.forEach((s,i)=>{if(p>=s-.001)n=i})
   setPart(n)
   if(bar.current)bar.current.style.width=(pos*100)+'%'
   if(lite)return
   let frame=p*(frames-1)
   if(!movie){
    const i=Math.max(0,times.findLastIndex(s=>p>=s))
    const f=clamp((p-times[i])/((times[i+1]??1)-times[i]))
    frame=Math.min(7,i+f*f*(3-2*f))
   }
   const a=Math.floor(frame),b=Math.min(a+1,frames-1)
   if(pos<.10)drawFrame(-1,1,1+pos*.42)
   if(pos>.025){
    const fade=clamp((pos-.025)/.075)
    if(!images.get(a)?.naturalWidth){drawFrame(-1,1,1);return}
    drawFrame(a,fade,1)
    if(a!==b)drawFrame(b,(frame-a)*fade,1)
   }
  }
  function tick(){raf=0;pos+= (goal-pos)*(lite?1:.22);if(Math.abs(goal-pos)<.00015)pos=goal;paint();if(pos!==goal)raf=requestAnimationFrame(tick)}
  function update(){goal=clamp(-el.getBoundingClientRect().top/(el.offsetHeight-c.clientHeight));if(!raf)raf=requestAnimationFrame(tick)}
  function size(){const r=Math.min(devicePixelRatio,2);c.width=c.clientWidth*r;c.height=c.clientHeight*r;update()}
  function fetchFrame(i:number){
   return new Promise<void>(resolve=>{
    const img=new Image()
    img.onload=img.onerror=()=>{if(!dead){images.set(i,img);setLoad(Math.round(100*++loaded/(Math.min(frames,10)+1)));if(pos<1)paint()}resolve()}
    img.src=base+(movie&&i>=0?'/frames/'+(small?'mobile':'desktop')+'/'+String(i+1).padStart(4,'0')+'.webp':'/images/'+(small?'m':'')+(i===-1?4:keys[i])+'.webp')
   })
  }
  if(lite)setLoad(100)
  else Promise.all([-1,...Array.from({length:Math.min(10,frames)},(_,i)=>i)].map(fetchFrame)).then(async()=>{
   for(let i=10;i<frames&&!dead;i+=4)await Promise.all(Array.from({length:Math.min(4,frames-i)},(_,j)=>fetchFrame(i+j)))
  })
  size()
  window.addEventListener('resize',size)
  window.addEventListener('scroll',update,{passive:true})
  if(!lite)Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([{gsap},{ScrollTrigger}])=>{
    if(dead)return
    gsap.registerPlugin(ScrollTrigger)
    trigger=ScrollTrigger.create({trigger:el,start:'top top',end:'bottom bottom',onUpdate:update})
  })
  return ()=>{dead=true;trigger?.kill();cancelAnimationFrame(raf);window.removeEventListener('resize',size);window.removeEventListener('scroll',update)}
 },[])
 useEffect(()=>{
  if(!playing)return
  const el=area.current!, end=el.offsetHeight-el.children[0].clientHeight
  let raf=0,last=performance.now(),y=scrollY>=end*.99?0:scrollY
  const stop=()=>play(false)
  function step(now:number){y+=Math.min(80,now-last)*end/32000;last=now;window.scrollTo({top:Math.min(y,end),behavior:'instant'});if(y<end)raf=requestAnimationFrame(step);else stop()}
  raf=requestAnimationFrame(step)
  const events=['wheel','touchmove','keydown','pointerdown']
  events.forEach(e=>window.addEventListener(e,stop,{passive:true}))
  return ()=>{cancelAnimationFrame(raf);events.forEach(e=>window.removeEventListener(e,stop))}
 },[playing])
 const title=[['We build your dreams,','brick by brick.'],['ඔබේ සිහින නිවස','අපි ගොඩනඟමු.'],['உங்கள் கனவு இல்லத்தை','நாங்கள் கட்டுகிறோம்.']][lang]
 const [stage,line,tag,detail]=chapters[Math.max(0,part)]
 return <section id="home" ref={area} className="journey">
 <div className="screen">
 <canvas ref={canvas} aria-label="A tropical Sri Lankan villa from site preparation to furnished interiors"/>
 <div className="shade"/>
 <div className="progress" ref={bar}><svg viewBox="0 0 44 25"><path d="M16 25V1l24 9H2L16 1l4 9v15M33 10v10h4"/></svg></div>
 <div className="heroCopy" key={part}>
 <div className="eyebrow"><i/>{part<0?'Design & build  /  Sri Lanka':('0'+(part+1)+'  /  '+stage)}</div>
 {part<0?<h1>{title[0]}<br/><em>{title[1]}</em></h1>:<h2>{line}</h2>}
 {part===6?<div className="flex flex-wrap gap-3"><a className="cta" href={routes.contact}>Get a Free Quote <ArrowUpRight/></a><a className="glass btn" href={site.whatsapp?'https://wa.me/'+site.whatsapp:routes.contact}>WhatsApp Us</a></div>:part<0?<button className="watch" onClick={()=>play(!playing)}><b>{playing?<Pause/>:<Play fill="currentColor"/>}</b> {playing?'Pause tour':'Play the tour'}</button>:null}
 </div>
 <aside className="steps">{chapters.map(([name],i)=><button key={name} className={part===i?'current':''} onClick={()=>go(i)}>{name}<i/></button>)}</aside>
 {part>=0&&<div className="room glass" key={stage}><strong>0{part+1}</strong><div>{tag}<small>{detail}</small></div></div>}
 <div className="heroBase">
 <button onClick={()=>part===6?document.querySelector('#studio')?.scrollIntoView({behavior:'smooth'}):go(part+1)}><ArrowDown/>{part<0?'Scroll to build':part===6?'Explore AFA':'Next stage'}</button>
 {part>=0&&<button aria-label={playing?'Pause tour':'Play tour'} onClick={()=>play(!playing)}>{playing?<Pause/>:<Play/>}</button>}
 <div><button aria-label="Previous stage" onClick={()=>go(Math.max(-1,part-1))}><ChevronLeft/></button><span>0{part+1} <i/> 07</span><button aria-label="Next stage" onClick={()=>go(part===6?-1:part+1)}><ChevronRight/></button></div>
 </div>
 </div>
 <div className={'boot '+(load>=100?'done':'')}><svg viewBox="0 0 180 100"><path d="M0 94H180M18 94V46L85 6L148 46V94H18M41 94V53H120V94M85 53V94M144 29V12H157V43"/></svg>Laying the foundation… {Math.min(100,load)}%</div>
 </section>
}
