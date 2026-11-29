export async function prepareImages(fileList,{square=false,aspect}={}){
 const files=Array.from(fileList||[]),valid=[],invalid=[];
 await Promise.all(files.map(async file=>{if(!file.type.startsWith('image/')){invalid.push(file.name);return}const url=URL.createObjectURL(file);try{const image=new Image();image.src=url;await image.decode();if((square&&image.naturalWidth!==image.naturalHeight)||(aspect==='landscape'&&image.naturalWidth<=image.naturalHeight)||(aspect==='portrait'&&image.naturalWidth>=image.naturalHeight)){invalid.push(file.name);URL.revokeObjectURL(url);return}valid.push({id:crypto.randomUUID(),name:file.name,url,file})}catch{invalid.push(file.name);URL.revokeObjectURL(url)}}));
 valid.sort((a,b)=>files.indexOf(a.file)-files.indexOf(b.file));return {valid,invalid};
}
