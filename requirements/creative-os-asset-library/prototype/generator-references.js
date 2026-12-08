import {assetToCanvasData,findCanvasPosition} from './project-context-model.js';
export function referenceNodeData(a){
 if(a.color)return {kind:'品牌色',title:a.name||'品牌色',color:a.color,assetId:a.id,assetKind:'品牌色',assetNote:a.note||''};
 if(a.kind==='字体')return {kind:'字体',title:a.name||'字体',assetId:a.id,assetKind:'字体',assetNote:a.note||''};
 return assetToCanvasData(a);
}
function cyclic(edges,source,target){if(source===target)return true;const seen=new Set([target]),pending=[target];while(pending.length){const node=pending.pop();for(const e of edges){if(e.source!==node)continue;if(e.target===source)return true;if(!seen.has(e.target)){seen.add(e.target);pending.push(e.target)}}}return false}
export function addGeneratorReferences(graph,targetId,assets,{mention=null,makeId=()=>crypto.randomUUID()}={}){
 let nodes=[...graph.nodes],edges=[...graph.edges];const target=nodes.find(n=>n.id===targetId);if(!target)return {nodes,edges,added:[],rejected:[]};const added=[],rejected=[];let prompt=target.data.prompt||'',inlineRefs=[...(target.data.inlineRefs||[])];
 for(const asset of assets){let source=asset.nodeId?nodes.find(n=>n.id===asset.nodeId):nodes.find(n=>n.id!==targetId&&n.data?.assetId===asset.id&&!cyclic(edges,n.id,targetId));
  if(source&&cyclic(edges,source.id,targetId)){rejected.push(asset.name);continue}
  if(!source){const id='ref-node-'+makeId();source={id,type:'media',position:findCanvasPosition(nodes,{x:target.position.x-340,y:target.position.y}),data:referenceNodeData(asset)};nodes.push(source)}
  if(!edges.some(e=>e.source===source.id&&e.target===targetId))edges.push({id:'ref-edge-'+makeId(),source:source.id,target:targetId});
  if(mention){const label=asset.name+(asset.color?' '+asset.color:'');const prefix=prompt.slice(0,mention.start),suffix=prompt.slice(mention.end);prompt=prefix+label+' '+suffix;mention={start:prefix.length+label.length+1,end:prefix.length+label.length+1};if(!inlineRefs.some(r=>r.id===source.id))inlineRefs.push({id:source.id,name:asset.name,color:asset.color,kind:asset.kind,image:asset.image||asset.src})}
  added.push(source.id);
 }
 nodes=nodes.map(n=>n.id===targetId?{...n,data:{...n.data,prompt,inlineRefs}}:n);return {nodes,edges,added,rejected};
}
export function migrateEmbeddedReferences(graph,makeId=()=>crypto.randomUUID()){
 let result={nodes:graph.nodes.map(n=>({...n,data:{...n.data}})),edges:[...graph.edges]};
 for(const node of graph.nodes){const refs=node.data?.embeddedRefs||[];if(!refs.length)continue;const next=addGeneratorReferences(result,node.id,refs,{makeId});result={nodes:next.nodes.map(n=>{if(n.id!==node.id)return n;const inlineRefs=[...(n.data.inlineRefs||[])];refs.forEach((r,i)=>{if(next.added[i]&&!inlineRefs.some(x=>x.id===next.added[i]))inlineRefs.push({...r,id:next.added[i]})});const {embeddedRefs,...data}=n.data;return {...n,data:{...data,inlineRefs}}}),edges:next.edges}}
 return result;
}
