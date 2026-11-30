import React from 'react';
import './custom-parameters.css';
import {Box,Ratio,ScanLine} from 'lucide-react';
export const parameterLabels={model:'模型',ratio:'比例',resolution:'分辨率'};
export const supportedParameters=type=>type==='文本'?[]:type==='音频'?['model']:['model','ratio','resolution'];
const models={图片:['GPT Image2','GPT Image 2.5','Seedream 4','Seedream 5.0 Pro','Seedream 5.5','Nano Banana Pro','Nano Banana Flash'],视频:['视频生成','Veo','Seedance','Seedance 2.0'],音频:['音频生成','Gemini 2.5 Flash TTS','Seed Audio 1.0']};
export function getExposedParameters(tool){const all=[...(tool?.fields||[]).filter(f=>f.selected!==false),...(tool?.outputs||[]).filter(o=>o.enabled!==false)],nodes=tool?.snapshot?.nodes||[],seen=new Set(),result=[];for(const item of all){if(!item.customParametersEnabled)continue;const node=nodes.find(n=>n.id===item.id);for(const key of item.openParameters||[]){const id=`${item.id}:${key}`;if(seen.has(id)||!supportedParameters(item.type).includes(key))continue;seen.add(id);const base=node?.data?.[key]||'';const choices=key==='model'?(models[item.type]||[]):key==='ratio'?['1:1','16:9','9:16','4:3','3:4']:['1K','2K','4K'];result.push({id,nodeId:item.id,key,label:parameterLabels[key],nodeLabel:item.label||node?.data?.title||'节点',base,choices:[...new Set([...(base?[String(base)]:[]),...choices])]})}}return result}
export function resolveParameters(tool,values={}){const result={};for(const p of getExposedParameters(tool)){const value=values[p.id]||p.base;if(value)(result[p.nodeId]??={})[p.key]=value}return result}
export default function CustomParameters({tool,values,onChange,nodeId,excludeNodeIds=[]}){
 const list=getExposedParameters(tool).filter(p=>nodeId?p.nodeId===nodeId:!excludeNodeIds.includes(p.nodeId));
 if(!list.length)return null;
 const groups=[...new Map(list.map(p=>[p.nodeId,p.nodeLabel])).entries()].map(([id,label])=>({id,label,params:list.filter(p=>p.nodeId===id)}));
 return <section className="custom-parameters" aria-label={nodeId?'字段自定义参数':'输出自定义参数'}>{!nodeId&&<h3>输出参数</h3>}{groups.map(group=><div key={group.id} className="custom-parameter-group">{!nodeId&&<div className="custom-parameter-group-title">{group.label}</div>}<div className="custom-parameters-row">{group.params.map(p=>{const Icon=p.key==='model'?Box:p.key==='ratio'?Ratio:ScanLine;return <label key={p.id} className="custom-parameter-item" title={p.nodeLabel+' · '+p.label}><Icon size={15}/><select aria-label={p.nodeLabel+' · '+p.label} value={values[p.id]||''} onChange={e=>onChange({...values,[p.id]:e.target.value})}><option value="">{p.base||('默认'+p.label)}</option>{p.choices.map(x=><option key={x} value={x}>{x}</option>)}</select></label>})}</div></div>)}</section>
}
