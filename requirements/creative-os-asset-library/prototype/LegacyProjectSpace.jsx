import React,{useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight} from 'lucide-react';
import {importLegacyProject,readRegistry} from './project-store';
import './project-context.css';
export default function LegacyProjectSpace({onBack,onImported}){
 const initialRoute=useRef(sessionStorage.getItem('cbos-legacy-route')||'#/brands');const frame=useRef(null),pending=useRef(false);const [snapshot,setSnapshot]=useState(null),[notice,setNotice]=useState('');
 const existing=snapshot&&readRegistry().projects.some(p=>p.id===`legacy-${snapshot.brandId}-${snapshot.projectId}`);
 useEffect(()=>{const receive=event=>{if(event.origin!==location.origin||event.source!==frame.current?.contentWindow||event.data?.type!=='legacy-project-route')return;const data=event.data.project;setSnapshot(data);if(pending.current){pending.current=false;const result=importLegacyProject(data);if(result)onImported(result.id);else setNotice('打开失败，请检查项目资料或浏览器存储空间')}};window.addEventListener('message',receive);return()=>window.removeEventListener('message',receive)},[onImported]);
 return <div className="legacy-shell"><header><button onClick={onBack}><ArrowLeft size={15}/> 项目工作台</button><div><b>项目空间</b><small>品牌、项目与创作资料</small></div><span/>{snapshot&&<button className="legacy-import" onClick={()=>{pending.current=true;frame.current?.contentWindow?.postMessage({type:'legacy-request-snapshot'},location.origin)}}>{existing?'进入项目工作台':'进入项目工作台'} <ArrowRight size={15}/></button>}</header>{notice&&<div className="legacy-notice">{notice}</div>}<iframe ref={frame} title="原有项目空间" src={'/legacy-project-space/index.html'+initialRoute.current}/></div>
}
