import {routes} from './routes'
import {useState} from 'react'
import {ArrowUpRight} from 'lucide-react'
import {districts,services,site} from '../config/site'
import map from '../config/map.json'
const fmt=(v:number)=>'Rs. '+Math.round(v).toLocaleString('en-US')
export default function Quote({children}:{children:React.ReactNode}){
 const [area,setArea]=useState('1600'),[finish,setFinish]=useState('Standard'),[floors,setFloors]=useState(1),[district,choose]=useState(districts[0])
 const range=site.prices[finish].map(v=>fmt(v*Number(area)*floors)).join(' – ')
 const valid=Number(area)>=100&&Number(area)<=50000
 return <>
 <section id="cost" className="blockPad split cream">
 <div><p className="label">Cost planner · Sample rates</p><h2>What could your home cost?</h2><p>Enter the approximate area of one floor. The estimate assumes equal floor sizes and excludes land.</p></div>
 <div className="calculator"><label>Area per floor · sq ft<input type="number" inputMode="numeric" min="100" max="50000" value={area} onChange={e=>setArea(e.target.value)}/></label>
 <div className="twos"><label>Finish<select value={finish} onChange={e=>setFinish(e.target.value)}>{Object.keys(site.prices).map(f=><option key={f}>{f}</option>)}</select></label>
 <label>Floors<select value={floors} onChange={e=>setFloors(+e.target.value)}>{[1,2,3,4].map(n=><option key={n}>{n}</option>)}</select></label></div>
 <output aria-live="polite">{valid?range:'Enter 100 to 50,000 sq ft'}</output><p>Estimate only. Final price after site visit.</p>
 <a className="cta" href={routes.contact+'?district='+encodeURIComponent(district)+(valid?'&budget='+encodeURIComponent(range):'')+'#contact'}>Request a detailed quote <ArrowUpRight/></a></div>
 </section>
 <section className="dark blockPad split"><div><p className="label">Why AFA</p><h2>The details behind the build.</h2></div>
 <ol>{["Quality materials","Fixed-price quotes","On-time handover","Warranty support","Skilled local crews"].map((s,i)=><li className="benefit" key={s}><small>0{i+1}</small>{s}</li>)}</ol></section>
 <section className="blockPad split region"><div><p className="label">Service areas · Sample coverage</p><h2>We build across Sri Lanka.</h2>
 <div className="chips">{districts.map(d=><button key={d} aria-pressed={d===district} onClick={()=>choose(d)}>{d}</button>)}</div>
 <a className="cta" href={routes.contact+'?district='+encodeURIComponent(district)+'#contact'}>Plan a visit in {district} <ArrowUpRight/></a></div>
 <div><svg viewBox="0 0 320 505" role="img" aria-label="Sri Lanka service districts">{map.map(([name,d])=>{
 const key=name.replace(' District',''),active=districts.includes(key)
 return <path key={name} d={d} className={active?(district===key?'selected':'served'):''} onClick={()=>active&&choose(key)}><title>{key}</title></path>})}</svg>
 <small>Map adapted from <a href="https://www.geoboundaries.org/">geoBoundaries</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, Wambacher · ODbL</small></div></section>
 {children}</>}
export function Contact({district,setDistrict,budget,setBudget}:{district:string,setDistrict:(v:string)=>void,budget:string,setBudget:(v:string)=>void}){
 const [brief,save]=useState('')
 return <section id="contact" className="dark blockPad split">
 <div><p className="label">Start a conversation</p><h2>Tell us about <em>your site.</em></h2>
 <p>{site.address} · {site.hours}</p>
 {site.phone&&<a href={'tel:'+site.phone}>{site.phone}</a>} {site.email&&<a href={'mailto:'+site.email}>{site.email}</a>}
 {site.whatsapp&&<a className="btn" href={'https://wa.me/'+site.whatsapp}>WhatsApp</a>}
 {site.mapEmbed?<iframe title="Office location" src={site.mapEmbed} loading="lazy"/>:<p className="demo">Local preview · Sample hours and coverage. Office map and contact details pending.</p>}</div>
 <form onChange={()=>save('')} onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);save(Array.from(data,([k,v])=>k+': '+v).join('\n'))}}>
 <label>Name<input name="Name" required autoComplete="name" pattern=".*\S.*" placeholder="Your full name"/></label>
 <label>Phone<input name="Phone" type="tel" inputMode="tel" autoComplete="tel" required pattern="[+]?[0-9 ]{9,18}" placeholder="+94 7X XXX XXXX"/></label>
 <label>District<select name="District" value={district} onChange={e=>setDistrict(e.target.value)}>{[...districts,'Other'].map(d=><option key={d}>{d}</option>)}</select></label>
 <label>Project type<select name="Project">{services.map(([s])=><option key={s}>{s}</option>)}</select></label>
 <label>Budget range · LKR<input name="Budget" placeholder="Your range or undecided" value={budget} onChange={e=>setBudget(e.target.value)}/></label>
 <label>Message<textarea name="Message" placeholder="Land size in perches, rooms, timing…" rows={3} required/></label>
 <button className="cta">Prepare my enquiry <ArrowUpRight/></button>
 {brief&&<div role="status" className="result"><p>Your brief is ready. Nothing has been sent yet.</p>
 <a className="btn" download="AFA-enquiry.txt" href={'data:text/plain;charset=utf-8,'+encodeURIComponent(brief)}>Download brief ↓</a>
 {site.whatsapp&&<a className="btn" href={'https://wa.me/'+site.whatsapp+'?text='+encodeURIComponent(brief)}>Send on WhatsApp</a>}
 {site.email&&<a className="btn" href={'mailto:'+site.email+'?subject=Project%20enquiry&body='+encodeURIComponent(brief)}>Email brief</a>}</div>}</form>
 </section>
}
