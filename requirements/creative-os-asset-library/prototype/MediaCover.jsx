import React from 'react';
import {Image as ImageIcon} from 'lucide-react';
export default function MediaCover({src,crop,alt=''}){
 if(!src)return <span className="tool-cover-placeholder"><ImageIcon size={24}/></span>;
 if(!crop)return <img src={src} alt={alt}/>;
 const x=crop.W===crop.w?0:crop.x/(crop.W-crop.w)*100,y=crop.H===crop.h?0:crop.y/(crop.H-crop.h)*100;
 return <span className="tool-crop-cover" role="img" aria-label={alt||'封面'} style={{backgroundImage:`url("${src}")`,backgroundSize:`${crop.W/crop.w*100}% ${crop.H/crop.h*100}%`,backgroundPosition:`${x}% ${y}%`,backgroundRepeat:'no-repeat'}}/>;
}
