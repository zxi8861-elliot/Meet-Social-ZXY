export function colorReference(hex){if(!/^#[0-9a-f]{6}$/i.test(hex||''))throw new Error('请输入六位十六进制颜色');const value=hex.toUpperCase();const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" fill="${value}"/></svg>`;return {type:'color',hex:value,image:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),instruction:`品牌色 ${value}，以纯色参考图与十六进制色值共同参与生成。`}}
export async function fontReference(font,text){const value=text.trim();if(!value)throw new Error('请输入要生成参考的文字');const source=font.fontData||font.fontUrl;if(!source)throw new Error('该字体仅有名称示例，请先添加字体文件或从官方字体库选择可用字体。');const family='reference-'+font.id;const face=new FontFace(family,`url(${JSON.stringify(source)})`);await face.load();document.fonts.add(face);try{const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=400;const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#111';ctx.textAlign='center';ctx.textBaseline='middle';let size=160;ctx.font=`${size}px "${family}"`;while(ctx.measureText(value).width>1080&&size>20){size-=4;ctx.font=`${size}px "${family}"`}ctx.fillText(value,600,200);return {type:'font',text:value,fontName:font.name,image:canvas.toDataURL('image/png'),instruction:`将“${value}”按 ${font.name} 绘制为图片，作为文字造型参考。`}}finally{document.fonts.delete(face)}}
function loadImage(url){return new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(new Error('图片读取失败'));image.src=url})}
export async function compositeLogos(baseUrl,logoUrls){
 const [base,...logos]=await Promise.all([baseUrl,...logoUrls].map(loadImage));
 const canvas=document.createElement('canvas');canvas.width=base.naturalWidth;canvas.height=base.naturalHeight;
 const ctx=canvas.getContext('2d');ctx.drawImage(base,0,0);
 const padding=canvas.width*.04,gap=canvas.width*.02,maxWidth=Math.max(1,(canvas.width-2*padding-gap*Math.max(0,logos.length-1))/Math.max(1,logos.length));
 const sizes=logos.map(logo=>{const scale=Math.min(canvas.width*.22/logo.naturalWidth,canvas.height*.16/logo.naturalHeight,maxWidth/logo.naturalWidth);return {width:logo.naturalWidth*scale,height:logo.naturalHeight*scale}});
 let x=canvas.width-padding-sizes.reduce((sum,size)=>sum+size.width,0)-gap*Math.max(0,logos.length-1);
 logos.forEach((logo,i)=>{const size=sizes[i];ctx.drawImage(logo,x,canvas.height-padding-size.height,size.width,size.height);x+=size.width+gap});
 return canvas.toDataURL('image/png');
}
export async function compositeLogo(baseUrl,logoUrl){return compositeLogos(baseUrl,[logoUrl])}

// Preserve the meaning of an asset when it is referenced from an existing canvas node.
export function canvasReferenceAsset(node,assets=[]){
 const data=node.data||{},original=assets.find(a=>a.id===data.assetId)||{};
 const name=/^(Image|Text|Video|Audio)$/i.test(data.title||'')?(data.kind||'画布素材'):(data.title||data.kind||'画布素材');
 const kind=data.isFontReference?'图片':(data.assetKind||original.kind||data.kind||'图片');
 const image=data.src||data.poster||original.image||original.src;
 const production=data.isFontReference&&image?{type:'font',image,text:data.text,fontName:data.fontName,instruction:`将“${data.text||''}”按 ${data.fontName||'所选字体'}绘制的图片作为文字造型参考。`}:undefined;
 return {id:'canvas:'+node.id,name,group:'画布',sourceScope:'画布',kind,image,src:image,text:data.text,color:data.color||original.color,note:data.assetNote||original.note,production};
}

// A reference's role remains visible in the prototype even though no model is called.
export function describeReference(asset){
 if(asset.production)return asset.production;
 if(asset.color)return colorReference(asset.color);
 const kind=String(asset.referenceKind||asset.kind||''),group=String(asset.group||'');
 const image=asset.image||asset.src;
 if(asset.isFontReference&&image)return {type:'font',image,text:asset.text,fontName:asset.fontName,instruction:`将“${asset.text||''}”按 ${asset.fontName||'所选字体'}绘制的图片作为文字造型参考。`};
 if(/^logo$/i.test(kind))return {type:'logo',image,instruction:'生成完成后按原始宽高比叠加 Logo，不交由模型重绘。'};
 if(/^icon$/i.test(kind))return {type:'icon',image,instruction:'图标作为图形参考参与本次创作；如需保持图标完全一致，可在画布直接使用原图。'};
 if(/商品/.test(kind)||group==='商品库')return {type:'product',image,instruction:'商品图片作为主体参考，提示词应说明需要保留的商品外观和细节。'};
 if(/影像风格|风格图/.test(kind))return {type:'style',image,instruction:'影像风格图作为氛围、色调和摄影风格参考。'};
 if(/版式/.test(kind))return {type:'layout',image,instruction:'版式图作为构图和排版参考，不代表文字或素材会被直接复制。'};
 if(/图形资产|素材图/.test(kind))return {type:'graphic',image,instruction:'图形素材作为画面元素或背景参考，也可直接添加到画布。'};
 if(image)return {type:'reference',image,instruction:'作为本次创作的参考素材，可在需求中说明使用方式。'};
 return null;
}
