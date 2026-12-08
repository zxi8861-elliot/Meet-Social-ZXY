import test from 'node:test';
import assert from 'node:assert/strict';
import {productMeta} from '../product-metadata.js';
import {mapLegacySnapshot} from '../project-context-model.js';
test('商品列表展示真实价格、图片数量及来源字段',()=>{
 const [item]=mapLegacySnapshot({brandId:'b',projectId:'p',products:[{id:'1',name:'手表',image:'cover',scenes:['a','b'],current:{amount:299,currency:'CNY'},creator:'张希',updatedAt:'2026-11-19 22:08'}]}).assets.filter(a=>a.group==='商品库');
 assert.deepEqual(productMeta(item),{price:'¥299',imageCount:'3 张图',creator:'张希',updated:'2026-11-19 22:08'});
});
test('缺失字段使用稳定的展示数据',()=>{
 const meta=productMeta({id:'example',image:'cover'});
 assert.match(meta.price,/^¥\d+$/);assert.match(meta.imageCount,/^\d+ 张图$/);assert.ok(meta.creator);assert.match(meta.updated,/^2026-11-\d{2} \d{2}:\d{2}$/);
 assert.deepEqual(productMeta({id:'example',image:'cover'}),meta);
});
