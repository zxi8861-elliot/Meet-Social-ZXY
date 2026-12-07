import {test} from 'node:test';
import assert from 'node:assert/strict';
import {assetToCanvasData} from '../project-context-model.js';
test('品牌色作为色块进入画布并保留颜色与资产标识',()=>{
 const node=assetToCanvasData({id:'c',name:'品牌色',kind:'品牌色',color:'#8064F2'});
 assert.equal(node.kind,'图片');assert.equal(node.assetId,'c');assert.equal(node.color,'#8064F2');assert.match(decodeURIComponent(node.src),/fill="#8064F2"/);
});
test('字体、商品链接和文本以可编辑文本节点呈现',()=>{
 assert.deepEqual(assetToCanvasData({id:'f',name:'思源黑体',kind:'字体'}),{kind:'文本',title:'思源黑体',text:'思源黑体',assetId:'f',assetKind:'字体'});
 assert.equal(assetToCanvasData({name:'商品',kind:'商品链接',url:'https://example.com/item'}).text,'https://example.com/item');
});
test('图片与视频保留素材来源',()=>{
 assert.equal(assetToCanvasData({name:'参考图',image:'data:image/png;base64,abc'}).src,'data:image/png;base64,abc');
 assert.equal(assetToCanvasData({name:'视频',kind:'视频',image:'clip.mp4'}).kind,'视频');
});

test('新节点避开现有节点并保留首选横向位置',async()=>{
 const {findCanvasPosition}=await import('../project-context-model.js');
 const existing=[{position:{x:0,y:0}},{position:{x:0,y:300}}];
 assert.deepEqual(findCanvasPosition(existing,{x:0,y:0}),{x:0,y:600});
 assert.deepEqual(findCanvasPosition(existing,{x:500,y:0}),{x:500,y:0});
});

test('个人音视频保留媒体类型和源文件',()=>{
 assert.deepEqual(assetToCanvasData({id:'a',name:'录音',kind:'音频',src:'data:audio/test'}),{kind:'音频',title:'录音',src:'data:audio/test',assetId:'a',assetKind:'音频'});
 assert.deepEqual(assetToCanvasData({id:'v',name:'视频',kind:'视频',src:'data:video/test'}),{kind:'视频',title:'视频',src:'data:video/test',assetId:'v',assetKind:'视频'});
});

test('商品链接草稿区分有效地址与无效输入',async()=>{
 const {prepareProductDrafts}=await import('../project-context-model.js');
 const rows=prepareProductDrafts('https://shop.example/item\nnot-a-url\nftp://example.com/a\nhttp://example.org/b');
 assert.deepEqual(rows.map(x=>x.valid),[true,false,false,true]);assert.deepEqual(rows.map(x=>x.checked),[true,false,false,true]);
});

test('原有项目快照保留品牌、项目规则和素材来源',async()=>{
 const {mapLegacySnapshot}=await import('../project-context-model.js');
 const result=mapLegacySnapshot({brandId:'brand',projectId:'p',projectName:'项目',brand:{brandName:'品牌',brandColors:[{name:'红',hex:'#FF0000'}],assetAi:['禁止重绘']},handbook:{background:'项目背景',aiRules:['禁止改商品']},products:[{id:'a',name:'商品',image:'/a.png'}]});
 assert.equal(result.id,'legacy-brand-p');assert.equal(result.brand,'品牌');assert.match(result.brandRules,/禁止重绘/);assert.match(result.rules,/禁止改商品/);assert.equal(result.assets.find(a=>a.kind==='品牌色').color,'#FF0000');assert.equal(result.assets.find(a=>a.kind==='商品图').image,'/a.png');
});

test('原项目禁用颜色不可作为普通可用素材并保留用途说明',async()=>{
 const {mapLegacySnapshot}=await import('../project-context-model.js');
 const mapped=mapLegacySnapshot({brandId:'b',projectId:'p',brand:{},handbook:{projectColors:[{name:'禁用绿',hex:'#39FF14',role:'禁用色',ban:'不得使用'}]}});
 assert.equal(mapped.assets[0].prohibited,true);assert.match(mapped.assets[0].note,/不得使用/);
});

test('项目细则按用户需求加载，常驻规则保持独立',async()=>{
 const {mapLegacySnapshot,matchProjectContext}=await import('../project-context-model.js');
 const project=mapLegacySnapshot({brandId:'b',projectId:'p',brand:{assetAi:['禁止重绘']},handbook:{aiRules:['保持商品真实'],ctaRules:['按钮用 Shop now'],safeAreas:[{channel:'Meta',top:250}],copyRules:['标题两行内']}});
 assert.match(project.rules,/保持商品真实/);assert.doesNotMatch(project.rules,/Shop now/);
 assert.deepEqual(matchProjectContext(project,'生成 CTA 按钮').map(x=>x.name),['CTA 规则']);
 assert.deepEqual(matchProjectContext(project,'适配 Stories 版位').map(x=>x.name),['版位安全区']);
 assert.deepEqual(matchProjectContext(project,'你好'),[]);
});

test('按渠道与市场收窄规则，通用请求仍保留所有规则',async()=>{
 const {mapLegacySnapshot,matchProjectContext}=await import('../project-context-model.js');
 const p=mapLegacySnapshot({brandId:'b',projectId:'p',handbook:{safeAreas:[{channel:'Meta',placement:'Stories / Reels',top:250},{channel:'Google Ads',placement:'Performance Max',top:63}],priceRules:[{market:'英国',currency:'GBP'},{market:'德国',currency:'EUR'}]}});
 const story=matchProjectContext(p,'Meta Stories 版位')[0].content;
 assert.match(story,/Meta/);assert.doesNotMatch(story,/Google/);assert.match(story,/顶部留白：250/);
 const price=matchProjectContext(p,'英国价格')[0].content;
 assert.match(price,/英国/);assert.doesNotMatch(price,/德国/);
 assert.match(matchProjectContext(p,'版位')[0].content,/Google/);
});

test('只从明确的需求推断创意问答',async()=>{
 const {inferCreativeAnswers}=await import('../project-context-model.js');
 assert.deepEqual(inferCreativeAnswers('Meta Stories 广告，包含优惠价格'),[[2],[],[]]);
 assert.deepEqual(inferCreativeAnswers('4:5 信息流，促进转化，中英双语'),[[0],[2],[2]]);
 assert.deepEqual(inferCreativeAnswers('做一张广告'),[[],[],[]]);
});

test('Logo 和图形类型在进入画布后仍可区分',()=>{
 assert.equal(assetToCanvasData({id:'logo',name:'Logo',kind:'Logo',image:'logo.png'}).assetKind,'Logo');
 assert.equal(assetToCanvasData({id:'icon',name:'图标',kind:'Icon',image:'icon.png'}).assetKind,'Icon');
});

test('保存并重新添加颜色或字体参考时保留素材用途',async()=>{
 const {canvasAssetForSave}=await import('../project-context-model.js');
 const original={title:'京东红',kind:'图片',assetKind:'品牌色',color:'#E1251B',src:'red.svg'};
 const saved=canvasAssetForSave(original);assert.equal(saved.kind,'图片');assert.equal(saved.referenceKind,'品牌色');
 const node=assetToCanvasData({...saved,id:'saved-color'});assert.equal(node.assetKind,'品牌色');assert.equal(node.color,'#E1251B');
 const font=canvasAssetForSave({title:'字体',kind:'图片',isFontReference:true,text:'京东',fontName:'思源',src:'text.png'});
 const restored=assetToCanvasData({...font,id:'saved-font'});assert.equal(restored.isFontReference,true);assert.equal(restored.text,'京东');assert.equal(restored.fontName,'思源');
});

test('项目手册的项目颜色、字体和案例按当前项目映射',async()=>{
 const {mapLegacySnapshot}=await import('../project-context-model.js');
 const p=mapLegacySnapshot({brandId:'b',projectId:'p',handbook:{projectColors:[{name:'活动红',hex:'#E1251B'}],textStyles:[{font:'思源黑体',role:'标题',weight:'700'}],references:[{name:'案例图',src:'/case.png'}]}});
 const assets=p.assets.filter(a=>a.group==='项目规范');
 assert.deepEqual(assets.map(a=>a.kind),['品牌色','字体','参考图']);
 assert.equal(assets[1].name,'思源黑体');assert.match(assets[1].note,/标题/);assert.equal(assets[2].image,'/case.png');
});
