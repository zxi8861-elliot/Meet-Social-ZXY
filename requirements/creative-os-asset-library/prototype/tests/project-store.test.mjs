import {test,beforeEach} from 'node:test';
import assert from 'node:assert/strict';
import {readRegistry,readProject,saveProject,selectProject} from '../project-store.js';
class MemoryStorage{constructor(){this.map=new Map()}getItem(k){return this.map.get(k)??null}setItem(k,v){this.map.set(k,String(v))}}
beforeEach(()=>{globalThis.localStorage=new MemoryStorage();globalThis.window={dispatchEvent:()=>true}});
test('旧版项目数据迁移为 NOVA 项目并保留已有资产',()=>{
 localStorage.setItem('cbos-project-context-v1',JSON.stringify({project:'已有项目',assets:[{id:'existing',name:'已有素材'}]}));
 const data=readRegistry();assert.equal(data.projects[0].project,'已有项目');assert.equal(data.projects[0].assets[0].id,'existing');assert.equal(data.projects[1].id,'luma');
});
test('项目切换与修改不会覆盖其他项目的资产',()=>{
 const nova=readProject('nova');const luma=readProject('luma');
 saveProject({...nova,assets:[...nova.assets,{id:'one',name:'仅 NOVA'}]});selectProject('luma');
 assert.equal(readProject().id,'luma');assert.deepEqual(readProject('luma').assets,luma.assets);assert.ok(readProject('nova').assets.some(a=>a.id==='one'));
});
test('已保存的示例图片升级不覆盖用户替换的图片',()=>{
 const data=readRegistry();data.projects[1].assets[1].image='/custom.png';localStorage.setItem('cbos-project-context-v2',JSON.stringify(data));
 assert.equal(readProject('luma').assets[1].image,'/custom.png');
});

test('项目画布列表按项目分开，新画布不会覆盖默认画布',async()=>{
 const {readProjectBoards,createProjectBoard}=await import('../project-store.js');
 const nova=readProject('nova'),luma=readProject('luma');const added=createProjectBoard(nova);
 assert.equal(readProjectBoards(nova).length,2);assert.equal(readProjectBoards(luma).length,1);assert.notEqual(added.key,readProjectBoards(nova)[0].key);
});

test('刷新原项目快照保留工作台新增素材',async()=>{
 const {importLegacyProject,refreshLegacyProject}=await import('../project-store.js');
 const snapshot={brandId:'brand',projectId:'project',projectName:'项目',brand:{brandName:'品牌',brandColors:[{name:'主色',hex:'#123456'}]},handbook:{background:'旧背景'}};
 const initial=importLegacyProject(snapshot);saveProject({...initial,assets:[...initial.assets,{id:'custom',name:'新增素材',group:'团队资产'}]});
 const updated=refreshLegacyProject({...snapshot,handbook:{background:'新背景'}});
 assert.equal(updated.identity,'新背景');assert.ok(updated.assets.some(a=>a.id==='custom'));assert.equal(readProject(updated.id).identity,'新背景');
});

test('原项目规则与素材随来源更新，工作台补充资料保留',async()=>{
 const {importLegacyProject}=await import('../project-store.js');
 const source={brandId:'b',projectId:'p',projectName:'项目',brand:{brandName:'品牌',brandColors:[{name:'蓝',hex:'#0000FF'}]},handbook:{background:'旧背景',aiRules:['旧规则']}};
 let linked=importLegacyProject(source);saveProject({...linked,localRules:'工作台补充',assets:[...linked.assets,{id:'mine',name:'新增素材',group:'团队资产'}]});
 localStorage.setItem('ps-demo-brand-b',JSON.stringify({brandName:'品牌',brandColors:[{name:'红',hex:'#FF0000'}]}));
 localStorage.setItem('ps-demo-handbook-p',JSON.stringify({background:'新背景',aiRules:['新规则']}));
 linked=readProject(linked.id);assert.equal(linked.identity,'新背景');assert.match(linked.rules,/新规则/);assert.match(linked.rules,/工作台补充/);assert.equal(linked.assets.find(a=>a.legacySource==='brandColors').color,'#FF0000');assert.ok(linked.assets.some(a=>a.id==='mine'));
});

test('京东演示项目共享品牌，画布可以移动且只出现在目标项目列表',async()=>{
 const {moveProjectBoard,readProjectBoards}=await import('../project-store.js');
 const spring=readProject('nova'),autumn=readProject('jd-autumn');assert.equal(spring.brandId,autumn.brandId);
 const key='cbos-project-board-nova';localStorage.setItem(key,JSON.stringify({name:'活动画布',projectId:autumn.id,nodes:[]}));moveProjectBoard(key,autumn.id,'活动画布');
 assert.ok(!readProjectBoards(spring).some(x=>x.key===key));assert.ok(readProjectBoards(autumn).some(x=>x.key===key));
});

test('更新演示素材不会替换用户修改过的旧项目',()=>{
 localStorage.setItem('cbos-project-context-v2',JSON.stringify({activeId:'nova',projects:[{id:'nova',project:'自定义项目',brand:'NOVA 品牌',assets:[{id:'mine',name:'我的素材'}]}]}));
 assert.equal(readProject('nova').project,'自定义项目');assert.equal(readProject('nova').assets[0].id,'mine');assert.equal(readProject('jd-spring').brand,'京东');
});

test('京东演示素材覆盖品牌及团队分类，并保留用户自定义素材',()=>{
 const p=readProject('nova');assert.equal(p.assets.filter(a=>a.kind==='Icon').length,30);assert.ok(p.assets.filter(a=>a.kind==='Logo').length>=4);assert.ok(p.assets.filter(a=>a.kind==='品牌色').length>=5);assert.ok(p.assets.filter(a=>a.group==='团队资产').length>=6);
 saveProject({...p,assets:[...p.assets,{id:'my-image',name:'自己上传',group:'团队资产',kind:'图片'}]});assert.ok(readProject('nova').assets.some(a=>a.id==='my-image'));
});

test('同一品牌的子项目共享品牌素材且保留各自项目素材',()=>{
 const spring=readProject('nova'),autumn=readProject('jd-autumn');const own={id:'own-campaign',name:'秋季案例',group:'项目规范',kind:'图片'};
 saveProject({...autumn,assets:[...autumn.assets,own]});const latest=readProject('nova');saveProject({...latest,assets:[...latest.assets,{id:'brand-extra',name:'新增品牌色',group:'品牌资产',kind:'品牌色',color:'#123456'}]});
 assert.ok(readProject('jd-autumn').assets.some(a=>a.id==='brand-extra'));assert.ok(readProject('jd-autumn').assets.some(a=>a.id==='own-campaign'));
});
