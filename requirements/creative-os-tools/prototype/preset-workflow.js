// A local, editable reconstruction of the workflow visible in the supplied ZCOOL project.
// Image URLs retain the transformations and watermark shown by the source page.
const raw='https://artflo-zcool-pre.meitudata.com/artflo/68fa23ac735235k7slscha7481.jpg?imageView2/2/w/100/format/webp';
const suffix='?imageView2/2/w/1040|watermark/1/image/aHR0cHM6Ly9hcnRmbG8temNvb2wtcHJlLm1laXR1ZGF0YS5jb20vYXJ0ZmxvLzY4ZjllNTY3NThmYTB2MmNjdzFwaDY5OTMzLnBuZw==/gravity/SouthWest/ws/0.1';
const img=(name,host='pre')=>`https://artflo-zcool${host==='pre'?'-pre':''}.meitudata.com/artflo/${name}${suffix}`;
const text=(id,title,x,y,content)=>({id,type:'media',position:{x,y},data:{kind:'文本',title,text:content}});
const image=(id,title,x,y,src,prompt='',ratio='3:4 · 1K',model='Seedream 4',count='1x')=>({id,type:'media',position:{x,y},data:{kind:'图片',title,src,prompt,ratio,model,count,contain:true}});
export const presetBoard={name:'电商系列组图 · 咖啡机',nodes:[
 image('original','产品原图',0,650,raw),
 text('retouch-brief','产品精修要求',0,340,'对咖啡机产品图进行商业精修：去除瑕疵和背景，优化光影与材质细节，置于纯白背景，保持产品外观。'),
 image('retouch','精修白底图',340,500,img('hcbms3io0akdhvojbb74cf821e.png','main'),'将产品精修为白底商业摄影，保留商品结构。'),
 text('angle-brief','左侧 45° 视角',690,0,'生成咖啡机左侧 45° 产品图，白色背景，添加自然柔和的投影。'),
 image('angle','左侧视角图',1030,0,img('hc8lcntk7csdbqj565fdefe2a0.png'),'左侧 45° 视角，白底，自然投影。'),
 text('back-brief','背面视角',690,280,'生成咖啡机标准背面图，均匀照明，产品居中，白底并保留清晰细节。'),
 image('back','背面图',1030,280,img('hc8lbkahpsfemiet0a402841ff.png'),'标准背面图，均匀照明，清晰展示细节。'),
 text('detail-brief','产品细节',690,560,'以四宫格展示咖啡机四个不同区域的微距特写，突出工艺与设计，白色背景。'),
 image('detail','四宫格细节图',1030,560,img('hc8lhs5lna4p8pbv72b81fc108.png'),'咖啡机细节微距四宫格，白底。'),
 text('scene-a-brief','场景 1 · 橄榄绿厨房',690,900,'清新雅致的家居摄影：咖啡机置于白色大理石台面，浅橄榄绿墙面；搭配花瓶、鲜花和牛角面包，柔和自然光，上方留白。'),
 image('scene-a','场景图 · 厨房',1030,900,img('hc8lf8l5lbkxbe2v0618782ee9.jpeg'),'白色大理石台面、橄榄绿墙、花瓶与牛角面包，柔和自然光。','9:16 · 2K','Seedream 4','2x'),
 text('scene-b-brief','场景 2 · 暖棕早餐',690,1180,'暖棕色墙面与木桌，米色窗帘；咖啡机旁摆放吐司、咖啡杯、咖啡豆和干花，柔和自然光。'),
 image('scene-b','场景图 · 早餐',1030,1180,img('hc8lg0vfxzb37nd8032c22c9ce.jpeg'),'暖棕色家居早餐场景，咖啡杯和吐司，自然光。','9:16 · 2K','Seedream 4','2x'),
 text('scene-c-brief','场景 3 · 甜点下午茶',690,1460,'暖黄色墙面、绿色桌布，咖啡机旁搭配草莓蛋糕与拉花咖啡，营造柔和舒适的下午茶氛围。'),
 image('scene-c','场景图 · 下午茶',1030,1460,img('hc9iivbum2bzc6rm65860f7d6d.jpeg'),'暖黄色与绿色的下午茶场景，咖啡、草莓蛋糕、自然光。','9:16 · 2K','Seedream 4','2x'),
 text('type-brief','标题设计要求',690,1810,'设计标题“品味醇香 定格时光”，搭配手写英文点缀和“复古意式咖啡机”说明文字；深灰色字，白色背景，简约复古。'),
 image('typography','标题字样',1030,1810,img('hc8lh0ihzdbitbg03b4c0748c9.jpeg'),'简约复古的咖啡机海报标题字样，白底。','4:3 · 2K','Seedream 4','2x'),
 text('poster-brief','海报合成要求',1370,1110,'把标题字样与场景图组合，文字置于画面左侧，制作风格统一的简约复古海报。'),
 image('poster','竖版海报',1710,1110,img('hc8ljlxwo13io9vr45be3a4569.jpeg'),'结合标题字样和场景图，生成简约复古海报。','9:16 · 2K','Seedream 4','2x'),
 text('wide-brief','横版调整要求',2050,960,'将海报改为左右排版，文字居左，保持整体风格与构图协调。'),
 image('wide','横版海报 16:9',2390,960,img('hc8lo04howq3pjinad9656702f.jpeg'),'文字居左，改为横向海报。','16:9 · 2K','Seedream 4','2x'),
 text('four-three-brief','4:3 调整要求',2050,1250,'将海报调整为 4:3，左侧留出适当边距，保持字体、风格和构图协调。'),
 image('four-three','海报 4:3',2390,1250,img('hc8lu1dwe16j53f3d8a1586a5a.jpeg'),'将横版海报调整为 4:3 并保留左侧边距。','4:3 · 2K','Seedream 4','2x')
],edges:[['original','retouch'],['retouch-brief','retouch'],['retouch','angle-brief'],['angle-brief','angle'],['retouch','back-brief'],['back-brief','back'],['retouch','detail-brief'],['detail-brief','detail'],['retouch','scene-a-brief'],['scene-a-brief','scene-a'],['retouch','scene-b-brief'],['scene-b-brief','scene-b'],['retouch','scene-c-brief'],['scene-c-brief','scene-c'],['type-brief','typography'],['typography','poster-brief'],['scene-a','poster-brief'],['poster-brief','poster'],['poster','wide-brief'],['wide-brief','wide'],['wide','four-three-brief'],['four-three-brief','four-three']].map(([source,target],i)=>({id:'preset-edge-'+i,source,target}))};
