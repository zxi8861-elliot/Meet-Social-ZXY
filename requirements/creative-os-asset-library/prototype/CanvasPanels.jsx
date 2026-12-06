import React,{useState} from 'react';
import {Modal,Input,Button,Checkbox,Slider,Tooltip} from 'antd';
import {Search,Maximize2,X,History} from 'lucide-react';
import {getTools} from './ToolStudio';
import {usePersonalAssets} from './ProjectContext';

export function CanvasTemplates({onClose,onApply}){
 const [q,Q]=useState(''),[expanded,E]=useState(false);
 const templates=getTools().filter(x=>x.name?.toLowerCase().includes(q.toLowerCase())).slice(0,12);
 return <section className={'canvas-templates'+(expanded?' expanded':'')} aria-label="我的模板"><header><b>我的模板</b><div><Tooltip title={expanded?'收起面板':'展开面板'}><Button type="text" size="small" aria-label={expanded?'收起面板':'展开面板'} icon={<Maximize2 size={16}/>} onClick={()=>E(!expanded)}/></Tooltip><Tooltip title="关闭"><Button type="text" size="small" aria-label="关闭模板" icon={<X size={16}/>} onClick={onClose}/></Tooltip></div></header><Input prefix={<Search size={15}/>} placeholder="搜索模板" aria-label="搜索模板" allowClear value={q} onChange={e=>Q(e.target.value)}/><div className="canvas-template-grid">{templates.length?templates.map(t=><button key={t.id} title={'应用模板 '+t.name} onClick={()=>onApply(t)}><div>{t.cover?<img src={t.cover} alt=""/>:<span>◇</span>}</div><span>{t.name}</span></button>):<p>暂无匹配的模板</p>}</div></section>
}
export function CanvasHistory({open,onClose,onApply}){
 const assets=usePersonalAssets(),[scope,S]=useState('全部画布'),[kind,K]=useState('全部'),[batch,B]=useState(false),[ids,I]=useState([]),[size,Z]=useState(2);
 const visible=assets.filter(a=>scope==='全部画布'&&(kind==='全部'||a.kind===kind));
 return <Modal open={open} onCancel={onClose} footer={null} width="88vw" className="canvas-history-modal" title="生成历史" destroyOnHidden><div className="canvas-history-controls"><div>{['全部画布','本画布'].map(x=><Button key={x} type={scope===x?'primary':'text'} onClick={()=>{S(x);I([])}}>{x}</Button>)}<i/>{['全部','图片','视频','音频','文本'].map(x=><Button key={x} type={kind===x?'primary':'text'} onClick={()=>{K(x);I([])}}>{x}</Button>)}</div><div><span>缩略图</span><Slider min={1} max={3} value={size} onChange={Z}/><Button onClick={()=>{B(!batch);I([])}}>{batch?'完成':'批量操作'}</Button></div></div>{batch&&<p className="history-batch-hint">选择素材后可批量添加到画布</p>}<div className={'canvas-history-grid size-'+size}>{visible.length?visible.map(a=><div key={a.id} className="canvas-history-card"><button onClick={()=>batch?I(xs=>xs.includes(a.id)?xs.filter(x=>x!==a.id):[...xs,a.id]):onApply(a)}>{a.image?<img src={a.image} alt=""/>:<span>{a.kind||'素材'}</span>}<small>{a.name}</small></button>{batch&&<Checkbox aria-label={'选择 '+a.name} checked={ids.includes(a.id)} onChange={e=>{const checked=e.target.checked;I(xs=>checked?[...xs,a.id]:xs.filter(x=>x!==a.id))}}/>}</div>):<div className="canvas-history-empty"><History size={24}/><p>暂无{scope==='本画布'?'本画布的':'符合条件的'}生成记录</p></div>}</div>{batch&&<div className="canvas-history-batch"><span>已选择 {ids.length} 项</span><Button onClick={()=>I(visible.map(a=>a.id))}>全选</Button><Button disabled={!ids.length} onClick={()=>{visible.filter(a=>ids.includes(a.id)).forEach(onApply);I([]);B(false)}}>添加到画布</Button><Button onClick={()=>{B(false);I([])}}>取消</Button></div>}</Modal>
}
