export const portable=process.env.NEXT_PUBLIC_PORTABLE==='true'
export const routes=portable
 ? {home:'index.html',about:'about.html',contact:'contact.html',sound:'villa.mp3'}
 : {home:'/',about:'/about/',contact:'/contact/',sound:'/villa.mp3'}
