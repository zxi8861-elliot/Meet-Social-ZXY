import React,{useState,useEffect,useRef} from 'react';
import {createPortal} from 'react-dom';
import {Search,ChevronRight,X} from 'lucide-react';
const category=a=>a.sourceScope==='画布'?'画布':a.sourceScope==='个人'?'个人资产':a.group==='团队资产'?'项目资产':a.group==='项目规范'?'项目规范':a.group==='商品库'?'商品库':'品牌套件';
export default function GeneratorReferencePicker({assets,refs=[],mode='mention',initialQuery='',anchor,onPick,onClose}){
 const [query,Q]=useState(initialQuery),[expanded,EXPAND]=useState(''),[tab,TAB]=useState(mode==='brand'?'品牌套件':'个人资产'),root=useRef(null),search=useRef(null);
 useEffect(()=>{search.current?.focus();const close=e=>{if(e.key==='Escape'){e.stopPropagation();onClose()}};const outside=e=>{if(root.current&&!root.current.contains(e.target)&&!e.target.closest('.ref-add'))onClose()};document.addEventListener('keydown',close);document.addEventListener('pointerdown',outside);return()=>{document.removeEventListener('keydown',close);document.removeEventListener('pointerdown',outside)}},[]);
 const isLibrary=mode!=='mention';
 const groups=mode==='brand'?['品牌套件','项目规范','商品库']:mode==='assets'?['个人资产','项目资产']:['画布','品牌套件','项目规范','个人资产','项目资产','商品库'];
 const matching=assets.filter(a=>[a.name,a.kind,a.color,a.note].filter(Boolean).join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 const already=new Set(refs.flatMap(r=>[r.id,r.nodeId,r.assetId]).filter(Boolean));
 const row=(a,key,{showAdded=false}={})=>{const exists=already.has(a.nodeId||a.id);return <button type="button" key={key} className="generator-reference-row" disabled={showAdded&&exists} onClick={()=>onPick(a)}><span className="generator-reference-thumb" style={a.color?{background:a.color}:undefined}>{a.image?<img src={a.image} alt=""/>:a.color?'':a.kind==='字体'?'Aa':a.kind==='文本'?'T':a.kind==='视频'?'▶':a.kind==='音频'?'♫':'◇'}</span><span className="generator-reference-name">{a.name}{a.color?' '+a.color:''}</span>{showAdded&&exists&&<small>已引用</small>}</button>};
 const current=refs.filter(r=>(r.name||'').toLowerCase().includes(query.trim().toLowerCase()));
 const visibleLibraryGroups=query.trim()?groups:[tab];
 const libraryMatches=matching.filter(a=>groups.includes(category(a)));
 const rect=anchor?.getBoundingClientRect();const width=isLibrary?320:260,height=isLibrary?410:330;const left=Math.max(12,Math.min((rect?.left||12),window.innerWidth-width-24)),top=Math.max(12,Math.min((rect?.top||12)-height,window.innerHeight-height-10));
 return createPortal(<div ref={root} className={'generator-reference-picker nodrag nopan'+(isLibrary?' is-library':'')} style={{position:'fixed',left,top,bottom:'auto',zIndex:1000}} role="dialog" aria-label={mode==='mention'?'引用素材':mode==='brand'?'从品牌资产添加':'从项目资产添加'} onPointerDown={e=>e.stopPropagation()}>
  {isLibrary&&<div className="generator-library-header"><strong>{mode==='brand'?'品牌资产':'项目资产库'}</strong><button aria-label="关闭引用面板" onClick={onClose}><X size={16}/></button></div>}
  <div className="generator-reference-search"><Search size={15}/><input ref={search} aria-label="搜索可引用资产" placeholder={isLibrary?(mode==='brand'?'搜索品牌资产':'搜索素材'):'搜索'} value={query} onChange={e=>Q(e.target.value)}/>{!isLibrary&&<button aria-label="关闭引用面板" onClick={onClose}><X size={15}/></button>}</div>
  {isLibrary&&<div className="generator-library-tabs" role="tablist" aria-label="素材分类">{groups.map(group=><button key={group} role="tab" aria-selected={tab===group} className={tab===group?'active':''} onClick={()=>{TAB(group);Q('')}}>{group==='个人资产'?'个人':group==='项目资产'?'当前项目':group}</button>)}</div>}
  <div className="generator-reference-scroll">
   {isLibrary? <>{visibleLibraryGroups.map(group=>{const items=libraryMatches.filter(a=>category(a)===group);if(query&&!items.length)return null;return <section key={group}>{query&&<div className="generator-reference-caption">{group==='个人资产'?'个人':group==='项目资产'?'当前项目':group}</div>}{items.length?items.map((a,i)=>row(a,group+'-'+i,{showAdded:true})):<p className="generator-reference-empty">暂无可引用资产</p>}</section>})}{query&&!libraryMatches.length&&<p className="generator-reference-empty">没有找到相关素材</p>}</>:<>
    {current.length>0&&<><div className="generator-reference-caption">已引用</div>{current.map((a,i)=>row(a,'current-'+i))}</>}
    {groups.map(group=>{const items=matching.filter(a=>category(a)===group&&!already.has(a.nodeId||a.id));if(query&&!items.length)return null;return <section key={group}><button className="generator-reference-group" onClick={()=>EXPAND(expanded===group?'':group)} aria-expanded={expanded===group||Boolean(query)}><span>{group}</span><ChevronRight size={15} className={expanded===group||query?'is-open':''}/></button>{(expanded===group||query)&&<div>{items.length?items.map((a,i)=>row(a,group+'-'+i)):<p>暂无可引用资产</p>}</div>}</section>})}
    {query&&!matching.length&&!current.length&&<p>没有找到相关素材</p>}
   </>}
  </div>
 </div>,document.querySelector('.editor')||document.body);
}
