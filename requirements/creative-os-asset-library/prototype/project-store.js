import {mapLegacySnapshot} from './project-context-model.js';
const LEGACY_KEY='cbos-project-context-v1';
const KEY='cbos-project-context-v2';
const jdBrandAssets=[
 {id:'logo',name:'京东品牌标识',group:'品牌资产',kind:'Logo',image:'/assets/jd/logo.png'},
 {id:'jd-icon',name:'京东图标',group:'品牌资产',kind:'Icon',image:'/assets/jd/icon.png'},
 {id:'color',name:'京东红',group:'品牌资产',kind:'品牌色',color:'#E1251B'},
 {id:'jd-white',name:'辅助白',group:'品牌资产',kind:'品牌色',color:'#FFFFFF'},
 {id:'jd-font',name:'思源黑体',group:'品牌资产',kind:'字体',note:'品牌字体'},
 {id:'jd-graphic',name:'京东活动视觉参考',group:'品牌资产',kind:'品牌图形资产',image:'/assets/jd/campaign.png'},
 {id:'jd-photo',name:'电商商品影像参考',group:'品牌资产',kind:'品牌影像风格',image:'/assets/jd/product1.jpg'},
 {id:'jd-layout',name:'大促版式参考',group:'品牌资产',kind:'品牌版式原则',image:'/assets/jd/campaign.png'},
 {id:'product1',name:'无线扩音器',group:'商品库',kind:'商品图',image:'/assets/jd/product1.jpg'},
 {id:'product2',name:'精选商品',group:'商品库',kind:'商品图',image:'/assets/jd/product2.jpg'},
 {id:'team1',name:'电商活动视觉参考',group:'团队资产',kind:'图片',image:'/assets/jd/campaign.png'},
 {id:'team2',name:'商品素材参考',group:'团队资产',kind:'图片',image:'/assets/jd/product1.jpg'}
];
const iconNames=[['ShoppingBag','购物袋'],['ShoppingCart','购物车'],['Package','包裹'],['Gift','礼物'],['Tag','价格标签'],['Percent','折扣'],['TicketPercent','优惠券'],['Truck','配送'],['Store','店铺'],['CreditCard','支付'],['Wallet','钱包'],['Heart','收藏'],['Star','星标'],['Search','搜索'],['ScanLine','扫码'],['MapPin','位置'],['Clock','时效'],['ShieldCheck','保障'],['BadgeCheck','认证'],['Sparkles','焕新'],['Flame','热销'],['Camera','相机'],['Headphones','耳机'],['Smartphone','手机'],['Monitor','电脑'],['Coffee','咖啡'],['Shirt','服饰'],['Home','居家'],['Leaf','生鲜'],['Award','奖章']];
const brandExtras=[
 ...[['jd-logo-horizontal','京东横版标识','logo-horizontal.svg'],['jd-logo-vertical','京东竖版标识','logo-vertical.svg'],['jd-logo-wordmark','京东文字标识','logo-wordmark.svg'],['jd-logo-history','历史标识参考','official-03.png']].map(([id,name,file])=>({id,name,group:'品牌资产',kind:'Logo',image:'/assets/jd/'+file,note:'京东品牌标识'})),
 ...iconNames.map(([key,name])=>({id:'icon-'+key,name,group:'品牌资产',kind:'Icon',image:'/assets/jd/icons/'+key+'.svg',note:'品牌图标'})),
 ...[['jd-silver','辅助浅灰','#CECECE'],['jd-slate','辅助深灰','#54565A'],['jd-black','辅助黑','#222222'],['jd-warm','暖色','#FFB4A6'],['jd-sand','暖金','#F7D394'],['jd-cool','冷色','#A9C7E8']].map(([id,name,color])=>({id,name,group:'品牌资产',kind:'品牌色',color,note:'品牌辅助色'})),
 ...[['jd-lang','京东朗正体'],['jd-font-2','思源黑体 Regular'],['jd-font-3','思源黑体 Bold'],['jd-font-4','Inter']].map(([id,name])=>({id,name,group:'品牌资产',kind:'字体',note:'品牌字体'})),
 ...[['red-wave','红色波纹背景'],['red-stage','红色陈列台底图'],['light-grid','浅色网格底图'],['confetti','促销点缀背景']].map(([file,name])=>({id:'graphic-'+file,name,group:'品牌资产',kind:'品牌图形资产',image:'/assets/jd/'+file+'.svg',note:'品牌图形底图'})),
 ...[['mood1','明亮生活方式'],['mood2','零售空间氛围'],['mood3','自然人物风格'],['mood4','极简商品静物'],['mood5','鲜明色彩静物'],['mood6','动感商品摄影']].map(([file,name])=>({id:'style-'+file,name,group:'品牌资产',kind:'品牌影像风格',image:'/assets/jd/'+file+'.jpg',note:'Unsplash 摄影风格参考'})),
 ...[['official-05','京东图书活动版式'],['brandColor05','京东红品牌活动参考'],['campaign','活动商品组合版式'],['ipImg05','品牌形象应用参考']].map(([file,name])=>({id:'layout-'+file,name,group:'品牌资产',kind:'品牌版式原则',image:'/assets/jd/'+file+'.png',note:'品牌版式参考'})),
 ...[['mood4','手表商品'],['mood5','耳机商品'],['mood6','运动鞋商品'],['mood1','生活方式素材'],['mood2','零售空间素材'],['mood3','服饰场景素材']].map(([file,name],i)=>({id:'team-extra-'+i,name,group:'团队资产',kind:'图片',image:'/assets/jd/'+file+'.jpg',note:'项目素材'})),
 ...[['mood4','简约手表'],['mood5','无线耳机'],['mood6','运动鞋']].map(([file,name],i)=>({id:'demo-product-'+i,name,group:'商品库',kind:'商品图',image:'/assets/jd/'+file+'.jpg',price:['¥299','¥399','¥599'][i],note:'商品信息'}))
];
function enrichDemo(p){if(p.brandId!=='jd-demo')return p;const stale=new Set(['jd-graphic','jd-photo','jd-layout','jd-icon']);const oldDemoImages=new Set(['/assets/jd/campaign.png','/assets/jd/product1.jpg','/assets/jd/icon.png']);const sampleNames={'活动红（示例）':'活动红','辅助白（示例）':'辅助白','京东朗正体（示例）':'京东朗正体','暖色示例':'暖色','暖金示例':'暖金','冷色示例':'冷色'};const assets=p.assets.filter(a=>!stale.has(a.id)||!oldDemoImages.has(a.image)).map(a=>((a.id.startsWith('demo-rule-')||['jd-warm','jd-sand','jd-cool'].includes(a.id))&&sampleNames[a.name])?{...a,name:sampleNames[a.name]}:a);const ids=new Set(assets.map(a=>a.id));const projectSamples=[{id:'demo-rule-'+p.id+'-red',name:'活动红',group:'项目规范',kind:'品牌色',color:'#E1251B'},{id:'demo-rule-'+p.id+'-light',name:'辅助白',group:'项目规范',kind:'品牌色',color:'#FFFFFF'},{id:'demo-rule-'+p.id+'-font',name:'京东朗正体',group:'项目规范',kind:'字体',note:'项目标题字体'}];return {...p,assets:[...assets,...brandExtras.filter(a=>!ids.has(a.id)),...projectSamples.filter(a=>!ids.has(a.id))]}}
const projectReference={id:'jd-project-ref',name:'活动视觉参考',group:'项目规范',kind:'图片',image:'/assets/jd/campaign.png'};
const initial={id:'nova',project:'春季焕新',brand:'京东',brandId:'jd-demo',identity:'京东春季焕新营销项目',brandIdentity:'京东电商品牌',rules:'文案突出春季焕新；商品信息以实际为准。',brandRules:'使用京东红与清晰的品牌标识；活动信息须准确。',assets:[...jdBrandAssets,projectReference]};
const second={id:'luma',project:'夏日产品上新',brand:'LUMA 品牌',brandIdentity:'简洁、自然的生活用品品牌',identity:'夏日新品推广项目',brandRules:'使用自然采光与低饱和色彩。',rules:'保持自然质感，商品信息须准确。',assets:[{id:'luma-color',name:'LUMA 绿色',group:'品牌资产',kind:'品牌色',color:'#476B5D'},{id:'luma-ref',name:'夏日氛围参考',group:'品牌资产',kind:'风格图',image:'/assets/luma-style.png'},{id:'luma-product',name:'新品参考',group:'商品库',kind:'商品图',image:'/assets/luma-product.png'}]};
const jdProjects=[{...initial,id:'jd-autumn',project:'秋季上新',identity:'秋季上新项目',rules:'突出秋季上新氛围，商品展示保持真实。'},{...initial,id:'jd-1111',project:'双十一大促',identity:'双十一活动项目',rules:'突出活动利益点；价格、活动日期和优惠条件以实际为准。'}];
function seedRegistry(){let legacy={};try{legacy=JSON.parse(localStorage.getItem(LEGACY_KEY)||'{}')}catch{}return {activeId:'nova',projects:[{...initial,...legacy,id:'nova'},second,...jdProjects]}}
function readSource(key,fallback){try{const value=localStorage.getItem(key);return value==null?fallback:JSON.parse(value)}catch{return fallback}}
function syncLegacyProject(project){
 if(!project.legacy?.brandId||!project.legacy?.projectId)return project;
 const {brandId,projectId,snapshot={}}=project.legacy;
 const source={brandId,projectId,projectName:project.project,brand:readSource('ps-demo-brand-'+brandId,snapshot.brand||null),handbook:readSource('ps-demo-handbook-'+projectId,snapshot.handbook||null),products:readSource('ps-demo-products-'+projectId,snapshot.products||[])};
 if(!source.brand&&!source.handbook&&!source.products?.length)return project;
 const mapped=mapLegacySnapshot(source),localAssets=project.assets.filter(a=>!a.legacySource||a.inheritedFrom),localRules=project.localRules||'';
 return {...project,...mapped,baseRules:mapped.rules,localRules,rules:[mapped.rules,localRules].filter(Boolean).join('\n'),assets:[...mapped.assets,...localAssets],legacy:{...mapped.legacy}};
}
export function readRegistry(){
 try{const data=JSON.parse(localStorage.getItem(KEY)||'null');if(data&&Array.isArray(data.projects)&&data.projects.length){const untouched=data.projects.find(p=>p.id==='nova'&&p.brand==='NOVA 品牌'&&p.project==='春季品牌推广'&&p.assets?.length===5&&p.assets.map(a=>a.id).join(',')==='logo,color,style,font,product');const enriched=untouched?{...data,projects:data.projects.map(p=>p===untouched?initial:p)}:data;const hasDemo=enriched.projects.some(p=>p.brandId==='jd-demo');const candidates=hasDemo?jdProjects:[{...initial,id:'jd-spring'},...jdProjects];const withDemo={...enriched,projects:[...enriched.projects,...candidates.filter(j=>!enriched.projects.some(p=>p.id===j.id))]};return {...withDemo,projects:withDemo.projects.map(raw=>{const p=enrichDemo(syncLegacyProject(raw));return p.id!=='luma'?p:{...p,assets:p.assets.map(a=>a.id==='luma-ref'&&a.image==='/assets/tools-3.png'?{...a,image:'/assets/luma-style.png'}:a.id==='luma-product'&&a.image==='/assets/tools-4.png'?{...a,image:'/assets/luma-product.png'}:a)}})}}}catch{}const seeded=seedRegistry();return {...seeded,projects:seeded.projects.map(enrichDemo)};
}
function writeRegistry(data){try{localStorage.setItem(KEY,JSON.stringify(data));window.dispatchEvent(new Event('project-context-change'));return true}catch(error){if(error?.name==='QuotaExceededError'){window.dispatchEvent(new CustomEvent('project-context-error',{detail:'浏览器存储空间不足，请减少图片数量或使用更小的文件。'}));return false}throw error}}
export function readProject(id){const data=readRegistry();return data.projects.find(p=>p.id===(id||data.activeId))||data.projects[0]}
export function saveProject(p){const data=readRegistry();const brandAssets=p.assets.filter(a=>a.group==='品牌资产');return writeRegistry({...data,projects:data.projects.map(item=>item.id===p.id?p:(p.brandId&&item.brandId===p.brandId&&!item.legacy?{...item,assets:[...item.assets.filter(a=>a.group!=='品牌资产'),...brandAssets]}:item))})}
export function addProject(p){const data=readRegistry();return writeRegistry({...data,projects:[...data.projects,p]})}
export function selectProject(id){const data=readRegistry();if(data.projects.some(p=>p.id===id))writeRegistry({...data,activeId:id})}

const BOARDS_KEY='cbos-project-boards-v1';
export function readProjectBoards(project){
 let index=[];try{index=JSON.parse(localStorage.getItem(BOARDS_KEY)||'[]')}catch{}
 const base={key:'cbos-project-board-'+project.id,projectId:project.id,name:project.project+' · 画布'};
 let baseOwner=project.id;try{const saved=JSON.parse(localStorage.getItem(base.key)||'null');baseOwner=saved? saved.projectId:project.id}catch{};return [...(baseOwner===project.id?[base]:[]),...index.filter(x=>x.projectId===project.id&&x.key!==base.key)].map(entry=>{
  try{const saved=JSON.parse(localStorage.getItem(entry.key)||'null');return {...entry,name:saved?.name||entry.name,cover:saved?.nodes?.find(n=>n.data?.src)?.data.src||''}}catch{return entry}
 });
}
export function moveProjectBoard(key,projectId,name){if(!key)return;let index=[];try{index=JSON.parse(localStorage.getItem(BOARDS_KEY)||'[]')}catch{};const next=index.filter(x=>x.key!==key);if(projectId)next.push({key,projectId,name});localStorage.setItem(BOARDS_KEY,JSON.stringify(next))}
export function createProjectBoard(project){
 const entry={key:'cbos-project-board-'+project.id+'-'+crypto.randomUUID(),projectId:project.id,name:project.project+' · 新画布'};
 let index=[];try{index=JSON.parse(localStorage.getItem(BOARDS_KEY)||'[]')}catch{}
 localStorage.setItem(BOARDS_KEY,JSON.stringify([...index,entry]));return entry;
}

export function importLegacyProject(snapshot){
 if(!snapshot?.brandId||!snapshot?.projectId)return null;
 const data=readRegistry();const mapped=mapLegacySnapshot(snapshot);const existing=data.projects.find(p=>p.id===mapped.id);
 if(existing){if(!writeRegistry({...data,activeId:existing.id}))return null;return existing}
 if(!writeRegistry({...data,activeId:mapped.id,projects:[...data.projects,mapped]}))return null;return mapped;
}

export function refreshLegacyProject(snapshot){
 if(!snapshot?.brandId||!snapshot?.projectId)return null;
 const data=readRegistry(),mapped=mapLegacySnapshot(snapshot),old=data.projects.find(p=>p.id===mapped.id);
 if(!old)return importLegacyProject(snapshot);
 const localAssets=old.assets.filter(a=>!a.legacySource||a.inheritedFrom);
 const updated={...old,...mapped,assets:[...mapped.assets,...localAssets]};
 if(!writeRegistry({...data,activeId:updated.id,projects:data.projects.map(p=>p.id===updated.id?updated:p)}))return null;
 return updated;
}
