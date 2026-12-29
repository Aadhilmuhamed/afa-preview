import {useEffect,useRef,useState} from 'react'
import {Volume2,VolumeX} from 'lucide-react'
import {routes} from './routes'

export default function Sound(){
 const ref=useRef<HTMLAudioElement>(null)
 const [playing,setPlaying]=useState(false)
 const [error,setError]=useState(false)
 useEffect(()=>{
  const player=ref.current!
  player.volume=.35
  function remember(){
   try{sessionStorage.setItem('afa-track',JSON.stringify([!player.paused,player.currentTime]))}catch{}
  }
  try{
   const [enabled,time]=JSON.parse(sessionStorage.getItem('afa-track')||'[]')
   if(time)player.currentTime=time
   if(enabled)player.play().catch(()=>setPlaying(false))
  }catch{}
  window.addEventListener('pagehide',remember)
  return ()=>window.removeEventListener('pagehide',remember)
 },[])
 function toggle(){
  const player=ref.current!
  setError(false)
  if(!player.paused)player.pause()
  else player.play().catch(()=>setError(true))
 }
 return <><audio ref={ref} preload="none" loop src={routes.sound} onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
 <button className="soundSwitch" type="button" aria-label="Background music" aria-pressed={playing} title={playing?'Pause music':'Play music'} onClick={toggle}>
 {playing?<Volume2/>:<VolumeX/>}<span>{playing?'Sound on':'Sound off'}</span></button>
 {error&&<span role="status" className="soundError">Sound unavailable. Tap to retry.</span>}</>
}
