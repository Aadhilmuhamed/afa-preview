const fs=require('fs'),cp=require('child_process')
const dir=process.argv[3]||'out'
fs.mkdirSync(dir,{recursive:true})
fs.copyFileSync('public/villa.mp3',dir+'/villa.mp3')
fs.cpSync('public/images',dir+'/images',{recursive:true})
for(const family of ['manrope','cormorant-garamond']){
 fs.copyFileSync('node_modules/@fontsource-variable/'+family+'/files/'+family+'-latin-wght-normal.woff2',dir+'/'+family+'.woff2')
}
const css=['style','content'].map(n=>fs.readFileSync('app/'+n+'.css','utf8')).join('\n').replace(/^@import .+$/gm,'').replaceAll('/images/','images/')
const js=cp.execFileSync(process.argv[2]||'esbuild',['scripts/offline.tsx','--bundle','--minify','--alias:next/image=./scripts/image.tsx','--define:process.env.NODE_ENV="production"','--define:process.env.NEXT_PUBLIC_PORTABLE="true"','--define:process.env.NEXT_PUBLIC_BASE_PATH=""','--target=es2022'],{encoding:'utf8',maxBuffer:6000000})
fs.writeFileSync(dir+'/site.js',js.replaceAll('"/images/','"images/'))
const base='@font-face{font-family:Manrope;src:url(manrope.woff2);font-weight:200 800}@font-face{font-family:Cormorant;src:url(cormorant-garamond.woff2);font-weight:300 700}*{box-sizing:border-box;margin:0;padding:0}html{--serif:Cormorant;--sans:Manrope}button,input,select,textarea{font:inherit;color:inherit;background:none;border:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%;height:auto}ol{list-style:none}dialog{border:none}.flex{display:flex}.flex-wrap{flex-wrap:wrap}.gap-3{gap:12px}'
for(const [name,title] of Object.entries({index:'AFA Construction | Sri Lanka',about:'About us | AFA Construction',contact:'Contact us | AFA Construction'}))
fs.writeFileSync(dir+'/'+name+'.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>'+title+'</title><style>'+base+css+'</style><body><div id="root"></div><script src="site.js"></script></body></html>')
