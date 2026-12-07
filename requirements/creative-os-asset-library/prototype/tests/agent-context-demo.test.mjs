import test from 'node:test';
import assert from 'node:assert/strict';
import {detectHumanReview,extractProjectMemory,findOutOfScopeProject} from '../agent-context-demo.js';
test('用户询问缺失的受众信息时暂停，已有信息不打断',()=>{assert.equal(detectHumanReview('根据目标人群制作文案',{},[]).type,'missing');assert.equal(detectHumanReview('根据目标人群制作文案',{audience:'年轻人'},[]),null)});
test('多项素材只有需要选择时才请求人工决策',()=>{const refs=[{id:'1',title:'素材一'},{id:'2',title:'素材二'}];assert.equal(detectHumanReview('帮我选哪个素材',{},refs).type,'choice');assert.equal(detectHumanReview('参考这些素材',{},refs),null)});
test('仅识别明确要求长期记住的偏好',()=>{assert.equal(extractProjectMemory('以后画面保持简洁'), '画面保持简洁');assert.equal(extractProjectMemory('这次画面保持简洁'), '')});
test('识别明确提及的其他项目但不拦截当前项目',()=>{const projects=[{id:'a',project:'春季焕新'},{id:'b',project:'双十一大促'}];assert.equal(findOutOfScopeProject('参考双十一大促','a',projects).id,'b');assert.equal(findOutOfScopeProject('参考春季焕新','a',projects),undefined)});
test('查看品牌色时只列出当前项目数据，禁用素材不返回', async()=>{const {lookupDemoKnowledge}=await import('../agent-context-demo.js');assert.deepEqual(lookupDemoKnowledge('看看品牌色有哪些',{assets:[{name:'红',color:'#E1251B'},{name:'禁用',color:'#000',prohibited:true}]}).items,['红 #E1251B']);assert.equal(lookupDemoKnowledge('做张海报',{assets:[]}),null)});
