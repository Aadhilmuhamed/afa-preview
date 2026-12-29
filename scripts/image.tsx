import type {ImgHTMLAttributes} from 'react'
export default function Image({fill,...props}:ImgHTMLAttributes<HTMLImageElement>&{fill?:boolean}){
 return <img loading="lazy" {...props} style={{...(fill?{position:'absolute',inset:0,height:'100%',width:'100%'} as const:{}),...props.style}}/>
}
