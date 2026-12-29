import {routes,base} from './routes'
import {useRef,useState,useEffect} from 'react'
import {ArrowUpRight,ChevronLeft,ChevronRight,X} from 'lucide-react'
import {motion} from 'motion/react'
import Image from 'next/image'
import {site,services,floors,processSteps,projects,reviews,faq} from '../config/site'
import Quote from './Quote'
const photo=(n:number)=>base+'/images/'+n+'.webp'
const changes=[['Site to home',0,4],['Exterior finishes',3,4],['Structure to facade',2,3]] as const
function Counter({value}:{value:string}){
 const r=useRef<HTMLElement>(null)
 useEffect(()=>{const node=r.current!;let id=0
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const observer=new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting)return
 observer.disconnect();const s=performance.now()
 function tick(now:number){const k=Math.min(1,(now-s)/1100);node.innerText=String(Math.round(Number(value)*(1-(1-k)**3)));if(k<1)id=requestAnimationFrame(tick)}
 id=requestAnimationFrame(tick)})
 observer.observe(node);return ()=>{observer.disconnect();cancelAnimationFrame(id)}},[value])
 return <strong ref={r}>{value}</strong>
}
function Process(){
 const host=useRef<HTMLElement>(null),track=useRef<HTMLDivElement>(null)
 useEffect(()=>{
 const h=host.current!,rail=track.current!
 function slide(){const box=h.getBoundingClientRect()
 if(innerWidth<1024||matchMedia('(prefers-reduced-motion: reduce)').matches){rail.style.transform='';return}
 const k=Math.max(0,Math.min(1,-box.top/Math.max(1,box.height-innerHeight)))
 rail.style.transform='translate3d('+(-k*(rail.scrollWidth-rail.clientWidth))+'px,0,0)'}
 slide();addEventListener('scroll',slide);addEventListener('resize',slide)
 return ()=>{removeEventListener('scroll',slide);removeEventListener('resize',slide)}
 },[])
 return <section id="process" className="dark" ref={host}><div className="blockPad timeline"><p className="label">Our process</p><h2>From site to keys.</h2><div ref={track} className="rail">{processSteps.map(([title,body],i)=><article key={title}><b>0{i+1}</b><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
}
function Gallery(){
 const [filter,select]=useState('All'),[index,setIndex]=useState(0)
 const filtered=projects.filter(p=>filter==='All'||p[1]===filter)
 const dialog=useRef<HTMLDialogElement>(null),slider=useRef<HTMLDivElement>(null)
 const current=filtered[index]||filtered[0]
 const step=(n:number)=>setIndex((index+n+filtered.length)%filtered.length)
 return <section className="blockPad" id="work"><p className="label">Concept gallery · Illustrative renders</p><h2>Project studies <sup>0{filtered.length}</sup></h2>
 <div className="chips">{['All','Houses','Renovations','Commercial','Landscaping'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>{select(f);setIndex(0);slider.current?.scrollTo(0,0)}}>{f}</button>)}</div>
 <div ref={slider} className="gallery">{filtered.map(([name,cat,id],i)=><button key={name} className="project" onClick={()=>{setIndex(i);dialog.current?.showModal()}}><Image src={photo(id)} width={1000} height={580} alt={name}/><div className="row"><h3>{name}</h3><ArrowUpRight/></div><small>{cat}</small></button>)}</div>
 <dialog className="viewer" data-lenis-prevent ref={dialog} aria-label="Project viewer" onKeyDown={e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}}>
 <div className="row"><span>{current[0]} · {index+1} / {filtered.length}</span><button aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button></div>
 <motion.div drag="x" dragConstraints={{left:0,right:0}} onDragEnd={(_:unknown,info:{offset:{x:number}})=>{if(Math.abs(info.offset.x)>50)step(info.offset.x<0?1:-1)}}><Image draggable={false} src={photo(current[2])} width={1672} height={941} alt={current[0]}/></motion.div>
 {filtered.length>1&&<div className="row"><button aria-label="Previous project" onClick={()=>step(-1)}><ChevronLeft/></button><button aria-label="Next project" onClick={()=>step(1)}><ChevronRight/></button></div>}</dialog></section>
}
export default function Sections({lang}:{lang:number}){
 const [floor,F]=useState(0),[pair,P]=useState(0),[cut,C]=useState(46),[review,R]=useState(0)
 const r=useRef<HTMLDivElement>(null)
 const [name,...rooms]=floors[floor]
 return <>
 <section id="studio" className="blockPad"><p className="label">AFA Construction · Sri Lanka</p>
 <h2>{['We build for life in the tropics, from shaded verandas to rooms that open onto the garden.','ශ්‍රී ලංකාවේ ජීවිතයට ගැළපෙන නිවාස අපි ඉදිකරමු.','இலங்கையின் காலநிலைக்கு ஏற்ற வீடுகளை நாங்கள் கட்டுகிறோம்.'][lang]}</h2>
 <div className="stats">{site.stats.map(([v,l])=><div key={l}><Counter value={v}/>{l}</div>)}</div><small>Illustrative company figures</small><div><a className="cta studioLink" href={routes.about}>About us <ArrowUpRight/></a></div></section>
 <section id="services" className="blockPad"><p className="label">Our services</p><h2>What we build.</h2>
 {services.map(([s,body,img],i)=><details name="offer" key={s} onPointerMove={e=>{e.currentTarget.style.setProperty('--x',Math.min(innerWidth*.77,e.clientX)+'px')}}><summary><small>0{i+1}</small>{s}</summary><p>{body}</p><a href={routes.contact} className="btn">Discuss this work <ArrowUpRight/></a><Image src={photo(img)} width={500} height={320} alt=""/></details>)}</section>
 <section id="villa" className="dark split"><div className="villaPhoto"><Image src={photo([6,9,8][floor])} alt={name+' level concept'} fill/></div>
 <div className="blockPad"><p className="label">Featured concept · Illustrative areas</p><h2>The palm villa.</h2>
 <div className="chips">{floors.map(([title],i)=><button key={title} aria-pressed={floor===i} onClick={()=>F(i)}>{title}</button>)}</div>
 <div className="plan">{rooms.map(([room,size])=><div key={room} style={{flexGrow:Number(size)}}>{room}<small>{size} sq ft</small></div>)}</div>
 <a className="cta" href={routes.contact}>Build something like this <ArrowUpRight/></a></div></section>
 <section className="blockPad"><p className="label">Before & after · Villa studies</p><h2>See the change.</h2>
 <div className="chips">{changes.map(([s],i)=><button aria-pressed={i===pair} onClick={()=>{P(i);C(46)}} key={s}>{s}</button>)}</div>
 <div className="compare"><Image fill src={photo(changes[pair][2])} alt="After"/><Image fill src={photo(changes[pair][1])} alt="Before" style={{clipPath:'inset(0 '+(100-cut)+'% 0 0)'}}/><div style={{left:cut+'%'}}><b>↔</b></div><input type="range" min="0" max="100" aria-label="Compare before and after" value={cut} onChange={e=>C(+e.target.value)}/></div></section>
 <Process/><Gallery/><Quote>
 <section className="blockPad reviews"><p className="label">Client stories · Sample testimonials</p>
 <div className="carousel" ref={r} onScroll={e=>R(Math.round(e.currentTarget.scrollLeft/e.currentTarget.clientWidth))}>{reviews.map(([q,n,d])=><article key={n}><blockquote>“{q}”</blockquote><p>{n} · {d}</p></article>)}</div>
 {reviews.map(([,n],i)=><button key={n} aria-label={'Story '+(i+1)} aria-pressed={review===i} onClick={()=>r.current?.scrollTo({left:i*r.current.clientWidth,behavior:'smooth'})}>0{i+1}</button>)}</section>
 <section className="blockPad split"><h2>Questions before building.</h2><div>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section></Quote>
 </>
}
