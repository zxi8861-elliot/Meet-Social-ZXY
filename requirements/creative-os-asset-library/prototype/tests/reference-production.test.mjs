import {test} from 'node:test';
import assert from 'node:assert/strict';
import {canvasReferenceAsset,describeReference} from '../reference-production.js';

test('从画布再次引用品牌色时保留色值与纯色图',()=>{
 const asset=canvasReferenceAsset({id:'n1',data:{kind:'图片',assetKind:'品牌色',title:'京东红',color:'#e1251b',src:'swatch'}});
 const plan=describeReference(asset);
 assert.equal(asset.sourceScope,'画布');assert.equal(plan.type,'color');assert.equal(plan.hex,'#E1251B');assert.match(decodeURIComponent(plan.image),/#E1251B/);
});
test('旧画布节点从原资产恢复 Logo 类型和使用说明',()=>{
 const asset=canvasReferenceAsset({id:'n2',data:{assetId:'logo',kind:'图片',src:'logo.png',title:'标志'}},[{id:'logo',kind:'Logo',note:'禁止变形'}]);
 assert.equal(asset.kind,'Logo');assert.equal(asset.note,'禁止变形');assert.equal(describeReference(asset).type,'logo');
});
test('画布中的字体参考图不被重新当作待输入字体',()=>{
 const asset=canvasReferenceAsset({id:'n3',data:{kind:'图片',title:'文字参考',isFontReference:true,text:'京东',fontName:'思源黑体',src:'text.png'}});
 assert.equal(asset.kind,'图片');assert.equal(describeReference(asset).type,'font');assert.match(asset.production.instruction,/京东/);
});
test('商品、图标、风格和版式使用说明各自不同',()=>{
 for(const [kind,type] of [['商品图','product'],['Icon','icon'],['品牌影像风格','style'],['品牌版式原则','layout'],['品牌图形资产','graphic']])assert.equal(describeReference({kind,image:'sample.png'}).type,type);
});
