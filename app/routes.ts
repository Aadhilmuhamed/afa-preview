export const base=process.env.NEXT_PUBLIC_BASE_PATH||''
export const portable=process.env.NEXT_PUBLIC_PORTABLE==='true'
export const routes=portable
 ? {home:'index.html',about:'about.html',contact:'contact.html',sound:'villa.mp3'}
 : {home:base+'/',about:base+'/about/',contact:base+'/contact/',sound:base+'/villa.mp3'}
