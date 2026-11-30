import React,{useEffect,useState} from 'react';
import {Popover,ConfigProvider,theme} from 'antd';
import {Image,Video,Music,FileText,RotateCcw,Layers} from 'lucide-react';
import {resolveHistoryAsset} from './history-assets';
import {exampleValue} from './tool-examples';
function InputPreview({entry}){
 const [src,S]=useState(''),[broken,BROKEN]=useState(false);
 useEffect(()=>{BROKEN(false);let alive=true,url='';resolveHistoryAsset(entry.src).then(x=>{url=x;if(alive)S(x)});return()=>{alive=false;if(url?.startsWith('blob:')&&entry.src?.startsWith('idb:'))URL.revokeObjectURL(url)}},[entry.src]);
 const fallback=entry.type==='图片'&&(!src||broken),displaySrc=fallback?entry.fallback:src;
 return <div className="history-input-preview"><strong>{entry.label}</strong>{entry.type==='图片'&&displaySrc?<><img src={displaySrc} alt={entry.label} onError={()=>{if(!fallback)BROKEN(true)}}/>{fallback&&<small className="history-preview-example">示例素材</small>}</>:entry.type==='视频'&&src?<video src={src} controls/>:entry.type==='音频'&&src?<audio src={src} controls/>:<p>{['图片','视频','音频'].includes(entry.type)?'暂无素材预览':(entry.value||'未记录内容')}</p>}</div>
}
export default function HistoryInputs({run,tool,onReuse}){
 const fields=tool.fields||[],seen=new Set(),entries=[];
 (run.items||[]).forEach(item=>{const values=item.values||{},assets=item.inputAssets||{};fields.filter(f=>f.selected!==false&&f.mode!=='静态锁定').forEach(f=>{const legacyImage=f.type==='图片'&&fields.filter(x=>x.type==='图片').length===1;const value=values[f.id]||(legacyImage?values.source:''),src=assets[f.id]||(legacyImage?assets.source:'');if(!value&&!src)return;const id=f.id+'|'+String(value)+'|'+String(src||'');if(seen.has(id))return;seen.add(id);entries.push({id,label:f.label||f.id,type:f.type,value,src,fallback:f.type==='图片'?(exampleValue(tool,f)||tool.cover||'/assets/tools-1.png'):''})})});
 const first=entries[0],Icon=({图片:Image,视频:Video,音频:Music})[first?.type]||FileText;
 return <div className="history-run-inputs">{entries.length?<ConfigProvider theme={{algorithm:theme.darkAlgorithm}}><Popover placement="bottom" mouseEnterDelay={0.15} trigger={['hover','click']} content={<div className="history-input-preview-list">{entries.map(e=><InputPreview key={e.id} entry={e}/>)}</div>}><button type="button" className="history-input-chip" aria-label={'查看本次输入，共 '+entries.length+' 项'}>{entries.length>1?<Layers size={14}/>:<Icon size={14}/>}<span>{entries.length>1?'本次输入 · '+entries.length+' 项':(first.value&&first.type!=='文本'?first.value:first.label)}</span></button></Popover></ConfigProvider>:<span className="history-input-missing">未记录输入</span>}{onReuse&&entries.length>0&&<button type="button" className="history-reuse" onClick={()=>onReuse(run)}><RotateCcw size={14}/>复用本次输入</button>}</div>
}
