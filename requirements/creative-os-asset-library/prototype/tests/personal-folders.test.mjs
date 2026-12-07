import {test,beforeEach} from 'node:test';
import assert from 'node:assert/strict';
import {readFolders,createFolder} from '../personal-folders.js';
import {colorReference} from '../reference-production.js';
class Storage{constructor(){this.values=new Map()}getItem(k){return this.values.get(k)||null}setItem(k,v){this.values.set(k,String(v))}}
beforeEach(()=>{globalThis.localStorage=new Storage();globalThis.window={dispatchEvent:()=>true}});
test('文件夹支持同级重名校验与嵌套',()=>{const root=createFolder('素材');assert.equal(root.ok,true);assert.equal(createFolder('素材').ok,false);const child=createFolder('素材',root.folder.id);assert.equal(child.ok,true);assert.equal(readFolders().find(f=>f.id===child.folder.id).parentId,root.folder.id)});
test('品牌色生成纯色图片并携带标准色值',()=>{const ref=colorReference('#e1251b');assert.equal(ref.hex,'#E1251B');assert.match(decodeURIComponent(ref.image),/fill="#E1251B"/);assert.match(ref.instruction,/#E1251B/);assert.throws(()=>colorReference('red'))});
test('个人和不同项目的团队文件夹相互隔离',()=>{const a=createFolder('参考','','个人');const b=createFolder('参考','','团队:project-a');assert.equal(a.ok,true);assert.equal(b.ok,true);assert.equal(createFolder('参考','','团队:project-a').ok,false);assert.equal(createFolder('子目录',a.folder.id,'团队:project-a').ok,false)});
