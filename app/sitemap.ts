import {site} from '../config/site'
export const dynamic="force-static"
export default function sitemap(){return ['/','/about/','/contact/'].map(path=>({url:site.url+path}))}
