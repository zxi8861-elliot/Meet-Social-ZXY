import test from 'node:test';
import assert from 'node:assert/strict';
import {isMessageImage,messagePartsFromText,captureMessageParts} from '../agent-message-model.js';

test('图片展示为缩略图，颜色和字体保留在正文',()=>{
 const image={id:'image',title:'参考图',kind:'图片',url:'/image.png'};
 const color={id:'color',title:'京东红 #E1251B',kind:'图片',url:'data:image/svg+xml,...',production:{type:'color'}};
 const font={id:'font',title:'思源黑体',kind:'图片',production:{type:'font'}};
 assert.equal(isMessageImage(image),true);assert.equal(isMessageImage(color),false);assert.equal(isMessageImage(font),false);
 assert.deepEqual(messagePartsFromText('参考图 使用京东红 #E1251B 和思源黑体',[image,color,font]),[
  {type:'reference',id:'image'},{type:'text',text:' 使用'},{type:'reference',id:'color'},{type:'text',text:' 和'},{type:'reference',id:'font'}]);
});
test('保存消息时保留引用在正文中的原始位置',()=>{
 const text=value=>({nodeType:3,nodeValue:value});const chip=id=>({nodeType:1,classList:{contains:()=>false},dataset:{refId:id}});
 const root={childNodes:[text('用'),chip('color'),text('制作海报')]};
 assert.deepEqual(captureMessageParts(root,[{id:'color'}]),[{type:'text',text:'用'},{type:'reference',id:'color'},{type:'text',text:'制作海报'}]);
});
