export function assetToCanvasData(a){
 const title=a.name||'项目素材';const extra={...((a.referenceKind||a.kind)?{assetKind:a.referenceKind||a.kind}:{}),...(a.isFontReference?{isFontReference:true,text:a.text,fontName:a.fontName,fontId:a.fontId,contain:true}:{}),...(a.note?{assetNote:a.note}:{}),...(a.role?{assetRole:a.role}:{})};
 if(a.color){const src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="${a.color}"/></svg>`);return {kind:'图片',title,src,color:a.color,assetId:a.id,...extra}}
 if(a.kind==='字体'||a.kind==='文本'||(!a.image&&!a.src&&(a.url||a.text||a.note)))return {kind:'文本',title,text:a.text||a.url||a.note||a.name,assetId:a.id,...extra};
 return {kind:['视频','音频'].includes(a.kind)?a.kind:'图片',title,src:a.src||a.image||'',assetId:a.id,...extra};
}

// Keep inserted nodes away from existing content without disturbing the user's layout.
export function findCanvasPosition(nodes,preferred={x:0,y:0}){
 let point={...preferred};
 for(let i=0;i<80;i++){
  const overlaps=nodes.some(node=>{
   const x=node.position?.x||0,y=node.position?.y||0;
   const width=node.measured?.width||node.data?.width||235;
   const height=node.measured?.height||node.data?.height||240;
   return point.x<x+width+45&&point.x+280>x-45&&point.y<y+height+45&&point.y+250>y-45;
  });
  if(!overlaps)return point;
  point={x:preferred.x,y:preferred.y+(i+1)*300};
 }
 return point;
}

export function prepareProductDrafts(input){
 return input.split(/\r?\n/).map(value=>value.trim()).filter(Boolean).map((value,i)=>{
  let valid=false;try{const u=new URL(value);valid=u.protocol==='https:'||u.protocol==='http:'}catch{}
  return {name:'商品 '+(i+1),value,checked:valid,valid};
 });
}

export function mapLegacySnapshot(snapshot){
 const {brandId,projectId,projectName,brand={},handbook={},products=[]}=snapshot;
 const sourceBrand=brand||{},book=handbook||{};
 const text=value=>Array.isArray(value)?value.filter(x=>typeof x==='string').join('\n'):typeof value==='string'?value:'';
 const mapItems=(items,kind,group,key)=>Array.isArray(items)?items.map((item,i)=>({id:`legacy-${key}-${i}`,name:item.name||item.role||`${kind} ${i+1}`,group,kind,...(item.src?{image:item.src}:{}),...(item.hex?{color:item.hex}:{}),...([item.note,item.use&&'用途：'+item.use,item.ban&&item.ban!=='无'&&'禁用：'+item.ban].filter(Boolean).length?{note:[item.note,item.use&&'用途：'+item.use,item.ban&&item.ban!=='无'&&'禁用：'+item.ban].filter(Boolean).join('；')}:{}),...(item.role?{role:item.role}:{}),...(/禁用/.test(item.role||'')?{prohibited:true}:{}),legacySource:key})):[];
 const assets=[...mapItems(sourceBrand.logos,'Logo','品牌资产','logos'),...mapItems(sourceBrand.icons,'Icon','品牌资产','icons'),...mapItems(sourceBrand.brandColors,'品牌色','品牌资产','brandColors'),...mapItems(sourceBrand.brandFonts,'字体','品牌资产','brandFonts'),...mapItems(sourceBrand.imageStyle,'风格图','品牌资产','imageStyle'),...mapItems(sourceBrand.layoutPrinciples,'版式图','品牌资产','layoutPrinciples'),...mapItems(sourceBrand.graphicAssets,'素材图','品牌资产','graphicAssets'),...mapItems(book.projectColors,'品牌色','项目规范','projectColors'),...(Array.isArray(book.textStyles)?book.textStyles.filter(item=>item&&typeof item==='object'&&(item.font||item.name)).map((item,i)=>({id:'legacy-textStyles-'+i,name:item.font||item.name,group:'项目规范',kind:'字体',note:[item.role&&'用途：'+item.role,item.size&&'字号：'+item.size,item.weight&&'字重：'+item.weight,item.spacing&&'字距：'+item.spacing,item.line&&'行高：'+item.line].filter(Boolean).join('；'),legacySource:'textStyles'})):[]),...mapItems(book.references,'参考图','项目规范','references'),...(Array.isArray(products)?products.map((item,i)=>({id:`legacy-product-${item.id||i}`,name:item.name||`商品 ${i+1}`,group:'商品库',kind:item.image?'商品图':'商品链接',image:item.image||'',url:item.url||'',price:item.price??item.current,images:item.images,scenes:item.scenes,imageCount:item.imageCount,creator:item.creator,creatorName:item.creatorName,createdBy:item.createdBy,updatedAt:item.updatedAt,updateTime:item.updateTime,updated:item.updated,note:[item.sku&&'SKU：'+item.sku,Array.isArray(item.points)&&item.points.length&&'卖点：'+item.points.join('、'),Array.isArray(item.limits)&&item.limits.length&&'约束：'+item.limits.join('、')].filter(Boolean).join('；'),legacySource:'products'})):[])];
 const labels={market:'市场',currency:'货币',tax:'税费',original:'原价',current:'现价',discount:'优惠',validity:'有效期',condition:'适用条件',text:'内容',channel:'渠道',placement:'版位',size:'尺寸',top:'顶部留白',bottom:'底部留白',left:'左侧留白',right:'右侧留白',source:'来源',note:'说明',language:'语言',terms:'用词',format:'格式',wrap:'换行',culture:'文化语气'};
 const objectItems=items=>Array.isArray(items)?items.map(item=>{if(typeof item==='string')return {content:item,terms:[]};const content=Object.entries(item).filter(([,value])=>value!==''&&value!=null).map(([key,value])=>`${labels[key]||key}：${Array.isArray(value)?value.join('、'):value}`).join('；');const terms=[item.market,item.channel,item.placement].filter(Boolean).flatMap(value=>String(value).toLowerCase().split(/\s*[/／]\s*|\s+ads\b/i)).filter(value=>value.length>1);return {content,terms}}):[];
 const section=(name,terms,items)=>{const entries=objectItems(items);return {name,terms,items:entries,content:entries.map(item=>item.content).join('\n')}};
 const onDemandRules=[
  {name:'文案规则',terms:['文案','标题','copy','headline','规范'],content:text(book.copyRules)},
  {name:'CTA 规则',terms:['cta','行动按钮','按钮','引导'],content:text(book.ctaRules)},
  section('价格与优惠',['价格','优惠','折扣','price','discount'],book.priceRules),
  section('声明与条款',['声明','条款','t&c','terms','条件'],book.declarations),
  section('版位安全区',['安全区','版位','stories','reels','tiktok','尺寸'],book.safeAreas),
  section('本地化规范',['本地化','语言','英国','德国','法国','市场','地区'],book.localization),
  {name:'画面与构图',terms:['构图','画面','图片','风格','image','规范'],content:[text(book.composition),text(book.imageRules)].filter(Boolean).join('\n')}
 ].filter(item=>item.content);
 return {id:`legacy-${brandId}-${projectId}`,brand:sourceBrand.brandName||brandId,project:projectName||projectId,brandIdentity:sourceBrand.fixedCopy||'',identity:book.background||'',brandRules:[text(sourceBrand.assetRights),text(sourceBrand.assetAi)].filter(Boolean).join('\n'),rules:[text(book.sourceRules),text(book.aiRules),text(book.truthRules),text(book.compliance)].filter(Boolean).join('\n'),onDemandRules,assets,legacy:{brandId,projectId,mode:'linked',snapshot:{brand:brand||null,handbook:handbook||null,products:products||[]}}};
}

export function matchProjectContext(project,query){
 const input=String(query||'').toLowerCase();
 return (project.onDemandRules||[]).filter(section=>section.terms.some(term=>input.includes(term.toLowerCase()))).map(({name,content,items})=>{const matched=items?.filter(item=>item.terms.some(term=>input.includes(term)));return {name,content:matched?.length?matched.map(item=>item.content).join('\n'):content}});
}

// Only infer answers that are explicitly present in the brief.
export function inferCreativeAnswers(query){
 const text=String(query||'').toLowerCase(),answers=[[],[],[]];
 if(/4\s*[:：]\s*5/.test(text))answers[0].push(0);
 if(/1\s*[:：]\s*1/.test(text))answers[0].push(1);
 if(/stories|reels|9\s*[:：]\s*16/.test(text))answers[0].push(2);
 if(/品牌认知|产品认知/.test(text))answers[1].push(0);
 if(/突出.{0,3}卖点|产品卖点/.test(text))answers[1].push(1);
 if(/促进转化|提升转化|转化率/.test(text))answers[1].push(2);
 if(/中英双语|中英文|中英两种/.test(text))answers[2].push(2);
 else {if(/中文/.test(text))answers[2].push(0);if(/英文|英语/.test(text))answers[2].push(1)}
 return answers;
}

// Store media type for filtering and semantic type separately for later reuse.
export function canvasAssetForSave(data){
 return {name:data.title||'画布素材',kind:data.kind||'图片',src:data.src,poster:data.poster,text:data.text,
  ...(data.assetKind?{referenceKind:data.assetKind}:{}),...(data.color?{color:data.color}:{}),
  ...(data.assetNote?{note:data.assetNote}:{}),...(data.isFontReference?{isFontReference:true,fontName:data.fontName,fontId:data.fontId}:{} )};
}
