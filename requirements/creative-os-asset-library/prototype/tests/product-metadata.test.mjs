import test from 'node:test';
import assert from 'node:assert/strict';
import {productMeta} from '../product-metadata.js';
import {mapLegacySnapshot} from '../project-context-model.js';
test('商品列表展示真实价格、图片数量及来源字段',()=>{
 const [item]=mapLegacySnapshot({brandId:'b',projectId:'p',products:[{id:'1',name:'手表',image:'cover',scenes:['a','b'],current:{amount:299,currency:'CNY'},creator:'张希',updatedAt:'2026-11-19 22:08'}]}).assets.filter(a=>a.group==='商品库');
 assert.deepEqual(productMeta(item),{price:'¥299',imageCount:'3 张图',creator:'张希',updated:'2026-11-19 22:08'});
});
test('未提供的字段显示未记录而不杜撰',()=>{
 assert.deepEqual(productMeta({image:'cover'}),{price:'价格未记录',imageCount:'图片数未记录',creator:'未记录',updated:'未记录'});
});
