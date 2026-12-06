import React,{useEffect,useState} from 'react';
import {X} from 'lucide-react';
import {fontReference} from './reference-production';
import './project-context.css';

export default function ProjectTypography({project,initialFont,initialText,mode,onClose,onApply}){
 const fonts=project.assets.filter(a=>a.kind==='字体');if(initialFont&&!fonts.some(a=>a.id===initialFont.id))fonts.unshift(initialFont);
 const [fontId,setFont]=useState(initialFont?.id||fonts[0]?.id||'');
 const [text,setText]=useState(initialText||(mode==='separate'?'在此编辑分离后的文字':'新品上市'));
 const font=fonts.find(a=>a.id===fontId);
 const [busy,setBusy]=useState(false),[error,setError]=useState('');
 const apply=async()=>{setBusy(true);setError('');try{const result=mode!=='separate'&&font?await fontReference(font,text):null;onApply({text:text.trim(),fontId:font?.id||'',fontName:font?.name||'系统默认',referenceImage:result?.image})}catch(e){setError(e.message||'字体参考图生成失败，请检查字体文件。')}finally{setBusy(false)}};
 useEffect(()=>{const onKey=e=>{if(e.key==='Escape')onClose()};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[onClose]);
 return <div className="pc-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><section className="pc-dialog pc-typography" role="dialog" aria-modal="true" aria-label={mode==='separate'?'图文分离':'创建文字参考'}><header><div><h3>{mode==='separate'?'图文分离':'创建文字参考'}</h3><p>{mode==='separate'?'演示流程：选择项目字体并生成可编辑文字节点。':'输入需要的文字，并选择项目字体。'}</p></div><button aria-label="关闭" onClick={onClose}><X size={18}/></button></header><label>文字内容<textarea aria-label="文字内容" value={text} onChange={e=>setText(e.target.value)} maxLength={100}/></label><label>项目字体<select aria-label="项目字体" value={fontId} onChange={e=>setFont(e.target.value)}><option value="">系统默认</option>{fonts.map(f=><option key={f.id} value={f.id}>{f.name}</option>)}</select></label><div className="pc-type-preview" style={{fontFamily:(font?.fontData||font?.fontUrl)?`project-font-${font.id}, sans-serif`:undefined}}>{text||'预览文字'}</div>{font&&!font.fontData&&!font.fontUrl&&<small role="alert">此字体没有文件，请先上传字体或选择可用的字体。</small>}{error&&<small role="alert">{error}</small>}<footer className="pc-dialog-footer"><button onClick={onClose}>取消</button><button className="pc-primary" disabled={busy||!text.trim()||Boolean(mode!=='separate'&&font&&!font.fontData&&!font.fontUrl)} onClick={apply}>{mode==='separate'?'生成文字节点':mode==='edit-reference'?'保存修改':'添加文字参考'}</button></footer></section></div>
}
