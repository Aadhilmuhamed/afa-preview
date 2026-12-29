import {useEffect,useState} from 'react'
import {ArrowUpRight,ArrowDown} from 'lucide-react'
import {districts} from '../config/site'
import {Contact} from './Quote'
import {routes} from './routes'

const principles=[
 ['Read the land','We walk the plot to see where water collects, which rooms will catch the breeze and how people will arrive when it rains.'],
 ['Plan around your family','A shaded porch for the school run, a ground-floor room for a parent or a kitchen overlooking the garden can shape the whole plan.'],
 ['Agree on the details','We work through the drawings and the bill of quantities together so you can compare materials, finishes and costs before work starts.']
]

export function Inside({about,lang}:{about:boolean,lang:number}){
 const [district,choose]=useState(districts[0]),[budget,setBudget]=useState('')
 useEffect(()=>{
   const params=new URLSearchParams(location.search)
   const area=params.get('district')
   if(area&&districts.includes(area))choose(area)
   setBudget(params.get('budget')?.slice(0,90)||'')
 },[])
 const title=about?['About us','අප ගැන','எங்களை பற்றி']:['Contact us','අප අමතන්න','தொடர்பு கொள்ளுங்கள்']
 return <>
  <section className={'innerHero dark '+(about?'aboutHero':'contactHero')}>
   <div><p className="label">AFA Construction · Sri Lanka</p>
   <h1>{title[lang]}</h1>
   <a href={about?'#approach':'#contact'}><ArrowDown/>{about?'Our approach':'Start an enquiry'}</a></div>
  </section>
  {about?<><section id="approach" className="blockPad split">
   <div><p className="label">Our approach</p><h2>A home shaped by its <em>surroundings.</em></h2>
   <p>At AFA Construction, we build and renovate homes in Sri Lanka. Our work begins with the land and the daily routines of the people who will live there.</p></div>
   <ol className="principles">{principles.map(([name,detail],i)=><li key={name}><small>0{i+1}</small><div><h3>{name}</h3><p>{detail}</p></div></li>)}</ol>
  </section>
  <section className="dark split storyEnd"><div role="img" aria-label="Double-height living hall of the tropical villa"/>
   <div><p className="label">From plan to handover</p><h2>See how it comes together.</h2><a className="cta" href={routes.home+'#process'}>Explore the process <ArrowUpRight/></a><a className="btn" href={routes.contact}>Contact us <ArrowUpRight/></a></div>
  </section></>:<Contact district={district} setDistrict={choose} budget={budget} setBudget={setBudget}/>}
 </>
}
