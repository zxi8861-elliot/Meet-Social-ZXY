import React,{useEffect,useState} from 'react';
import {Button,ConfigProvider,Input,Modal,Switch,theme,message} from 'antd';
const KEY='cbos-project-memories-v1';
const readAll=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}};
export const readProjectMemory=id=>id?(readAll()[id]||{enabled:true,content:''}):{enabled:false,content:''};
export function useProjectMemory(id){
 const [memory,setMemory]=useState(()=>readProjectMemory(id));
 useEffect(()=>{const sync=()=>setMemory(readProjectMemory(id));sync();window.addEventListener('storage',sync);window.addEventListener('cbos-project-memory-updated',sync);return()=>{window.removeEventListener('storage',sync);window.removeEventListener('cbos-project-memory-updated',sync)}},[id]);
 const update=next=>{if(!id)return;try{const all=readAll();all[id]={...(all[id]||{enabled:true,content:''}),...next};localStorage.setItem(KEY,JSON.stringify(all));window.dispatchEvent(new Event('cbos-project-memory-updated'))}catch{message.error('项目记忆保存失败')}};
 return [memory,update];
}
export default function ProjectMemoryDialog({open,onClose,project,bound,memory,updateMemory}){
 const [draft,setDraft]=useState('');useEffect(()=>{if(open)setDraft(memory.content||'')},[open,project?.id]);
 const logo=project?.assets?.find(a=>/logo/i.test(a.kind||'')&&a.image)?.image;
 return <ConfigProvider theme={{algorithm:theme.darkAlgorithm}}><Modal open={open} title="项目记忆" onCancel={onClose} footer={null} destroyOnHidden><div className="agent-memory-dialog"><p>开启后，Agent 可按需查找当前品牌信息与项目手册，并使用此项目的记忆。同一项目的对话共用记忆。</p><div className="agent-memory-project"><span className="pc-context-icon">{bound&&logo?<img src={logo} alt=""/>:(project?.brand||'项').slice(0,1)}</span><span><b>{bound&&project?`${project.brand} / ${project.project}`:'未关联项目'}</b><small>{bound?'当前画布所属项目':'请先为画布选择项目'}</small></span><Switch aria-label="启用项目记忆" disabled={!bound} checked={Boolean(bound&&memory.enabled)} onChange={checked=>updateMemory({enabled:checked})}/></div><label htmlFor="agent-memory-text">自定义项目记忆</label><Input.TextArea id="agent-memory-text" rows={6} disabled={!bound} value={draft} onChange={e=>setDraft(e.target.value)} placeholder="例如：画面以简洁背景为主，突出商品主体。"/><small className="agent-memory-hint">明确提出的长期创作偏好也会自动记录；演示数据保存在本机。</small><div className="agent-memory-actions"><Button danger disabled={!bound} onClick={()=>{setDraft('');updateMemory({content:''})}}>清空记忆</Button><Button onClick={onClose}>取消</Button><Button type="primary" disabled={!bound} onClick={()=>{updateMemory({content:draft.trim()});onClose()}}>保存</Button></div></div></Modal></ConfigProvider>
}
