import {createRoot} from 'react-dom/client'
import Site from '../app/Site'
const path=location.pathname
const page=path.endsWith('/about.html')?'about':path.endsWith('/contact.html')?'contact':'home'
createRoot(document.getElementById('root')!).render(<Site page={page}/>)
if(location.hash)requestAnimationFrame(()=>requestAnimationFrame(()=>{
 document.getElementById(location.hash.slice(1))?.scrollIntoView()
}))
