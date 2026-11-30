import React,{useState} from 'react';
import {ArrowLeft,Image as ImageIcon,FileText,Film,Music,Check, X} from 'lucide-react';
import MediaCover from './MediaCover';
import {exampleValue} from './tool-examples';
import './tool-introduction.css';

export default function ToolIntroduction({tool,onBack,onStart,onTry}){
 const [preview,setPreview]=useState(null);
 const fields=(tool.fields||[]).filter(f=>f.selected!==false&&f.mode!=='静态锁定');
 const outputs=(tool.outputs||[]).filter(o=>o.enabled!==false);
 const nodes=tool.snapshot?.nodes||[];
 const sampleField=fields.find(f=>f.type==='图片'&&exampleValue(tool,f));
 const sampleSrc=sampleField&&exampleValue(tool,sampleField);
 const sampleNode=sampleField&&nodes.find(n=>n.id===sampleField.id);
 const sampleOutput=outputs.map(o=>({output:o,node:nodes.find(n=>n.id===o.id)})).find(x=>x.node?.data?.src||x.node?.data?.poster);
 const outputSrc=sampleOutput?.node?.data?.src||sampleOutput?.node?.data?.poster;
 const hasExamples=fields.some(f=>exampleValue(tool,f));
 const icon=type=>type==='图片'?<ImageIcon size={18}/>:type==='视频'?<Film size={18}/>:type==='音频'?<Music size={18}/>:<FileText size={18}/>;
 return <div className="intro-overlay"><div className="intro-scroll"><div className="intro-wrap"><button className="intro-back" onClick={onBack}><ArrowLeft size={16}/> 返回</button><div className="intro-layout"><main className="intro-main"><header className="intro-header"><div className="intro-title"><div className="intro-icon"><MediaCover src={tool.cover} crop={tool.coverCrop}/></div><div><div className="intro-title-row"><h1>{tool.name}</h1><span>{tool.version||'v1.0.0'}</span></div><p>{tool.description||'暂无工具介绍'}</p></div></div></header>
 <section className="intro-section"><div className="intro-heading"><h2>从一个案例开始</h2><p>先看看工作流里的示例，再开始你的创作。</p></div>{sampleSrc||outputSrc?<div className="intro-example"><div className="intro-example-top"><div><span className="intro-kicker">示例案例</span><h3>{tool.name}</h3><p>以下素材来自工作流示例，展示工具的输入与输出。</p></div>{hasExamples&&<button onClick={onTry}>用此案例试用</button>}</div><div className="intro-example-media">{sampleSrc&&<div><span>示例输入 · {sampleField.label}</span><button className="intro-media" onClick={()=>setPreview({src:sampleSrc,crop:sampleField.exampleCrop||sampleNode?.data?.crop,label:'示例输入'})}><MediaCover src={sampleSrc} crop={sampleField.exampleCrop||sampleNode?.data?.crop}/></button></div>}{outputSrc&&<div><span>示例输出 · {sampleOutput.output.label}</span><button className="intro-media" onClick={()=>setPreview({src:outputSrc,crop:sampleOutput.node.data.crop||sampleOutput.node.data.posterCrop,label:'示例输出'})}><MediaCover src={outputSrc} crop={sampleOutput.node.data.crop||sampleOutput.node.data.posterCrop}/></button></div>}</div></div>:<div className="intro-empty">暂未提供案例素材，可直接开始使用工具。</div>}</section>
 <section className="intro-section"><div className="intro-heading"><h2>你需要提供什么</h2><p>准备好以下内容，即可开始使用。</p></div>{fields.length?<div className="intro-input-grid">{fields.map((f,i)=><div className="intro-info-card" key={f.id||i}><div className="intro-info-icon">{icon(f.type)}</div><h3>{f.label}{f.required&&<em> 必填</em>}</h3><p>{f.description||`提供${f.type||'对应内容'}，用于运行工作流。`}</p></div>)}</div>:<div className="intro-empty">此工具未配置需要填写的输入项。</div>}</section>
 <section className="intro-section"><div className="intro-heading"><h2>它是如何工作的</h2><p>从输入到结果，只需简单几步。</p></div><div className="intro-steps">{[['提供所需内容','填写工具要求的素材和文字。'],['运行工作流','工具按照已配置的工作流处理内容。'],['查看生成结果','在工具面板的生成历史中查看结果。']].map(([a,b],i)=><div className="intro-step" key={a}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{a}</h3><p>{b}</p></div></div>)}</div></section>
 <section className="intro-section"><div className="intro-heading"><h2>你将获得什么</h2><p>工作流配置的最终输出。</p></div>{outputs.length?<div className="intro-outputs">{outputs.map((o,i)=><div key={o.id||i}><span className="intro-output-icon">{icon(o.type)}</span><div><b>{o.label||'输出结果'}</b><small>{o.type||'结果'}</small></div><Check size={16}/></div>)}</div>:<div className="intro-empty">暂未配置展示的输出项。</div>}</section></main>
 <aside className="intro-aside"><div className="intro-aside-head"><div className="intro-aside-cover"><MediaCover src={tool.cover} crop={tool.coverCrop}/></div><div><strong>{tool.name}</strong><span>{tool.version||'v1.0.0'}</span></div></div><p>{tool.description||'在工具面板中填写内容，运行工作流。'}</p><button className="intro-start" onClick={onStart} disabled={tool.status==='已下架'}>开始使用</button><small>使用时可在工具面板重新查看介绍</small></aside></div></div></div>{preview&&<div className="intro-preview" onClick={()=>setPreview(null)} role="dialog" aria-label={preview.label}><button aria-label="关闭预览" onClick={()=>setPreview(null)}><X/></button><div onClick={e=>e.stopPropagation()}><MediaCover src={preview.src} crop={preview.crop}/></div></div>}</div>
}
