import honorPrompts from './honor-workflow-prompts.json';
import {presetBoard} from './preset-workflow.js';
const pic='/assets/tools-1.png';
const honor='/assets/honor-original.jpg',honorV='/assets/honor-vertical.png',honorW='/assets/honor-wide.png',trip='/assets/trip-frame-1.png';
const crop=(x,y,w,h,W=3022,H=1476)=>({x,y,w,h,W,H});
const honorSquare=crop(842,383,150,150,3020,1478),honorVertical=crop(1116,627,151,268,3020,1478),honorWide=crop(1116,1046,267,150,3020,1478);
const frame1=crop(807,218,418,219),frame2=crop(823,547,418,219),frame3=crop(823,878,418,219),tripVideo=crop(1710,536,390,218);
const image=(id,title,x,y,src=pic,more={})=>({id,type:'media',position:{x,y},data:{kind:'图片',title,src,contain:true,...more}});
const video=(id,title,x,y,poster=pic,prompt='',ratio='1:1')=>({id,type:'media',position:{x,y},data:{kind:'视频',title,mockVideo:true,poster,prompt,ratio,model:'Seedance 2.0'}});
const edge=(a,b)=>({id:a+'-'+b,source:a,target:b});
const single={nodes:[image('source','产品原图',0,350,honor,{inputDescription:'请上传 1:1 的荣耀产品图'}),image('expanded9','扩图结果 · 9:16',400,650,honorV,{ratio:'9:16',prompt:'在保留主体和品牌信息的前提下，将原图扩展为 9:16 画面。'}),image('expanded16','扩图结果 · 16:9',400,1050,honorW,{ratio:'16:9',prompt:'在保留主体和品牌信息的前提下，将原图扩展为 16:9 画面。'}),video('v1','视频 · 1:1',950,350,honor,'根据原始产品图生成 1:1 动态视频，保持商品和文字清晰。'),video('v9','视频 · 9:16',950,650,honor,'根据竖版图片生成 9:16 动态视频，保持产品主体一致。','9:16'),video('v16','视频 · 16:9',950,1050,honor,'根据横版图片生成 16:9 动态视频，保持产品主体一致。','16:9')],edges:[edge('source','v1'),edge('source','expanded9'),edge('source','expanded16'),edge('expanded9','v9'),edge('expanded16','v16')]};
const multi={nodes:[image('frame1','关键帧 1',0,0,'/assets/trip-frame-1.png',{ratio:'16:9'}),image('frame2','关键帧 2',0,330,'/assets/trip-frame-2.png',{ratio:'16:9'}),image('frame3','关键帧 3',0,660,'/assets/trip-frame-3.png',{ratio:'16:9'}),{...video('video','多图合成视频',650,330,trip,'以三张参考图为关键帧生成动态视频，画面自然衔接。','16:9'),data:{...video('video','多图合成视频',650,330,trip,'以三张参考图为关键帧生成动态视频，画面自然衔接。','16:9').data,mockVideo:false,src:'/assets/trip-video.mp4',poster:'/assets/trip-video-poster.jpg'}}],edges:[edge('frame1','video'),edge('frame2','video'),edge('frame3','video')]};
const watermark={nodes:[image('source','原始水印图',0,200),image('clean','AI 去水印结果',350,200,pic,{prompt:'去除图中的水印，保留产品主体及背景。'}),image('resized','裁剪与调整尺寸',700,200,pic,{ratio:'16:9',cropMode:'智能保留主体',cropPosition:'居中',prompt:'按目标比例调整画面，保留主体。'}),video('generate','生成视频',1050,200,pic,'基于调整后的图片生成动态视频。','16:9'),image('logo','固定 Logo / 水印素材',1050,550,'/assets/demo-watermark.svg'),video('final','添加水印后的最终视频',1400,200,pic,'使用固定 Logo / 水印素材叠加至视频，保持主体清晰。','16:9')],edges:[edge('source','clean'),edge('clean','resized'),edge('resized','generate'),edge('generate','final'),edge('logo','final')]};
// 把原图形工作流中的说明节点折叠进生成节点，保留原有数据关系。
const mediaNodes=presetBoard.nodes.filter(n=>n.data.kind!=='文本');
const trace=(id,seen=new Set())=>{if(seen.has(id))return [];const next=new Set([...seen,id]);const n=presetBoard.nodes.find(x=>x.id===id);if(!n)return [];if(n.data.kind!=='文本')return [id];return presetBoard.edges.filter(e=>e.target===id).flatMap(e=>trace(e.source,next))};
const ecomNodes=mediaNodes.map(n=>{const texts=presetBoard.edges.filter(e=>e.target===n.id).map(e=>presetBoard.nodes.find(x=>x.id===e.source)).filter(x=>x?.data.kind==='文本').map(x=>x.data.text).filter(Boolean);return {...n,data:{...n.data,prompt:[n.data.prompt,...texts].filter(Boolean).join('\n')}}});
const ecomEdges=presetBoard.edges.filter(e=>mediaNodes.some(n=>n.id===e.target)).flatMap(e=>trace(e.source).map(source=>edge(source,e.target))).filter((e,i,a)=>e.source!==e.target&&a.findIndex(x=>x.source===e.source&&x.target===e.target)===i);
const field=(id,label,type,more={})=>({id,label,type,required:true,mode:'动态暴露',...more});const out=(id,label,type)=>({id,label,type,enabled:true});
const common={category:'业务案例',scope:'个人私有',status:'已上架',version:'v1.0.0',cover:pic,versions:[{version:'v1.0.0',date:'2026-11-27',author:'当前用户',note:'案例原型'}]};
// 依据会议后的实际画布连接关系整理；文案和素材为原型示例。
const textNode=(id,title,x,y,text='')=>({id,type:'media',position:{x,y},data:{kind:'文本',title,text}});
const honorFlow={nodes:[
 image('honor-source','原始产品图',0,240,'/assets/honor-workflow-source.jpg',{inputDescription:'上传一张产品广告原图'}),
 textNode('honor-brief-9','9:16 扩图补充说明',0,570,'无'),
 textNode('honor-brief-16','16:9 扩图补充说明',0,900,'无'),
 textNode('honor-prompt-9','9:16 扩图提示词',400,350,honorPrompts.vertical),
 textNode('honor-prompt-16','16:9 扩图提示词',400,800,honorPrompts.wide),
 image('honor-expanded-9','9:16 扩图结果',800,350,'/assets/honor-workflow-vertical.jpg',{ratio:'9:16',prompt:'结合原始产品图和 9:16 扩图提示词生成竖版图片。'}),
 image('honor-expanded-16','16:9 扩图结果',800,800,'/assets/honor-workflow-wide.jpg',{ratio:'16:9',prompt:'结合原始产品图和 16:9 扩图提示词生成横版图片。'}),
 textNode('honor-video-brief','视频补充说明',1200,720,'无'),
 textNode('honor-video-prompt','视频生成提示词',1200,400,honorPrompts.video),
 video('honor-video-1','1:1 视频',1650,50,honor,'根据原图和视频提示词生成方版视频。','1:1'),
 video('honor-video-9','9:16 视频',1650,400,honorV,'根据竖版扩图和视频提示词生成竖版视频。','9:16'),
 video('honor-video-16','16:9 视频',1650,800,honorW,'根据横版扩图和视频提示词生成横版视频。','16:9')
 ].map(n=>n.data.kind==='视频'?{...n,data:{...n.data,mockVideo:n.id!=='honor-video-1',src:n.id==='honor-video-1'?'/assets/honor-workflow-square.mp4':undefined,poster:n.id==='honor-video-1'?'/assets/honor-workflow-video-square.jpg':n.id==='honor-video-9'?'/assets/honor-workflow-video-vertical.jpg':'/assets/honor-workflow-video-wide.jpg'}}:n),edges:[
 edge('honor-source','honor-prompt-9'),edge('honor-brief-9','honor-prompt-9'),edge('honor-source','honor-prompt-16'),edge('honor-brief-16','honor-prompt-16'),
 edge('honor-prompt-9','honor-expanded-9'),edge('honor-source','honor-expanded-9'),edge('honor-prompt-16','honor-expanded-16'),edge('honor-source','honor-expanded-16'),
 edge('honor-source','honor-video-prompt'),edge('honor-expanded-9','honor-video-prompt'),edge('honor-expanded-16','honor-video-prompt'),edge('honor-video-brief','honor-video-prompt'),
 edge('honor-video-prompt','honor-video-1'),edge('honor-source','honor-video-1'),edge('honor-video-prompt','honor-video-9'),edge('honor-expanded-9','honor-video-9'),edge('honor-video-prompt','honor-video-16'),edge('honor-expanded-16','honor-video-16') ]};
export const cases=[
 {...common,id:'showcase-honor-workflow',caseKey:'honor-flow',name:'Honor电商图转视频',tags:['Honor','电商'],description:'上传原图并填写补充说明，生成两个比例的扩图与三条视频。',cover:'/assets/honor-workflow-source.jpg',exampleImage:'/assets/honor-workflow-source.jpg',fields:[field('honor-source','产品原图','图片',{description:'上传一张产品广告原图'}),field('honor-brief-9','9:16 扩图补充说明','文本',{required:false,defaultValue:'无',description:'选填，补充竖版布局、留白或安全区要求'}),field('honor-brief-16','16:9 扩图补充说明','文本',{required:false,defaultValue:'无',description:'选填，补充横版延展或版式要求'}),field('honor-video-brief','视频补充说明','文本',{required:false,defaultValue:'无',description:'选填，补充镜头、运动节奏或画面要求'})],outputs:[out('honor-expanded-9','9:16 扩图','图片'),out('honor-expanded-16','16:9 扩图','图片'),out('honor-video-1','1:1 视频','视频'),out('honor-video-9','9:16 视频','视频'),out('honor-video-16','16:9 视频','视频')],snapshot:honorFlow},
 {...common,id:'showcase-ratio',caseKey:'ratio',cover:honor,exampleImage:honor,name:'单图多比例视频',description:'一张图生成 1:1、16:9、9:16 三条视频。',fields:[field('source','产品原图','图片',{description:'请上传 1:1 的荣耀产品图'})],outputs:[out('v1','1:1 视频','视频'),out('v16','16:9 视频','视频'),out('v9','9:16 视频','视频')],snapshot:{...single,nodes:single.nodes.map(n=>n.data.kind==='视频'?{...n,data:{...n.data,mockVideo:false,src:n.id==='v1'?'/assets/honor-square.mp4':n.id==='v9'?'/assets/honor-vertical.mp4':'/assets/honor-wide.mp4',poster:n.id==='v1'?'/assets/honor-square-poster.jpg':n.id==='v9'?'/assets/honor-vertical-poster.jpg':'/assets/honor-wide-poster.jpg'}}:n)}},
 {...common,id:'showcase-multiframe',caseKey:'multi',cover:trip,exampleImage:trip,name:'多图关键帧视频',description:'输入三张关键帧图片，合成一条视频。',fields:[field('frame1','关键帧 1','图片'),field('frame2','关键帧 2','图片'),field('frame3','关键帧 3','图片')],outputs:[out('video','合成视频','视频')],snapshot:multi},
 {...common,id:'showcase-watermark',caseKey:'watermark',cover:'/assets/tools-6.png',exampleImage:'/assets/tools-6.png',name:'去水印与品牌水印视频',description:'上传原图，按固定流程去水印、改尺寸、生成视频并添加水印。',fields:[field('source','原始图片','图片'),field('resized','裁剪与调整尺寸','图片',{selected:false,customParametersEnabled:true,openParameters:['ratio','cropMode']})],outputs:[out('final','最终视频','视频')],snapshot:watermark},
 {...common,id:'showcase-ecommerce',caseKey:'ecommerce',name:'电商商品套图',description:'输入商品白底图、商品描述和标题描述，生成多角度商品图、细节图、场景图与多尺寸海报。',cover:presetBoard.nodes.find(n=>n.id==='retouch')?.data.src||pic,exampleImage:presetBoard.nodes.find(n=>n.id==='retouch')?.data.src||'',fields:[field('original','商品白底图','图片'),field('retouch-brief','商品描述','文本',{defaultValue:presetBoard.nodes.find(n=>n.id==='retouch-brief')?.data.text||''}),field('type-brief','电商图标题描述','文本',{defaultValue:presetBoard.nodes.find(n=>n.id==='type-brief')?.data.text||''})],outputs:[out('retouch','精修白底图','图片'),out('angle','左侧视角图','图片'),out('back','背面图','图片'),out('detail','四宫格细节图','图片'),out('scene-a','场景图 · 厨房','图片'),out('scene-b','场景图 · 早餐','图片'),out('scene-c','场景图 · 下午茶','图片'),out('wide','海报 16:9','图片'),out('poster','海报 9:16','图片'),out('four-three','海报 4:3','图片')],snapshot:{nodes:ecomNodes.map(n=>n.id==='original'?{...n,data:{...n.data,src:presetBoard.nodes.find(x=>x.id==='retouch')?.data.src}}:n),edges:ecomEdges}}
];
