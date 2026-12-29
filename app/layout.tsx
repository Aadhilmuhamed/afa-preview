import './style.css'
import './content.css'
import localFont from 'next/font/local'
import {site} from '../config/site'
const serif=localFont({src:'../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2',variable:'--serif',weight:'300 700'})
const sans=localFont({src:'../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',variable:'--sans',weight:'200 800'})
export const metadata={metadataBase:new URL(site.url),title:'AFA Construction | Modern house builders in Sri Lanka', description:'Explore a tropical home from foundation to finish. AFA Construction offers house renovation, planning and new builds across Sri Lanka.',openGraph:{title:site.name,images:['/images/4.webp'],type:'website'}}
export const viewport={width:'device-width',initialScale:1,viewportFit:'cover',themeColor:'#121212'}
export default function Layout({children}:{children:React.ReactNode}){
return <html lang="en" className={serif.variable+' '+sans.variable}><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'GeneralContractor',name:site.name,url:site.url,areaServed:'Sri Lanka',image:site.url+'/images/4.webp'})}}/>{children}</body></html>
}
