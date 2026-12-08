// Images are shown above the message; colors and fonts stay in the sentence.
export function isMessageImage(ref){return Boolean(ref?.kind==='图片'&&ref.url&&!ref.color&&!['color','font'].includes(ref.production?.type))}

export function messagePartsFromText(text='',attachments=[]){
 const parts=[];let cursor=0;
 while(cursor<text.length){let match=null;for(const ref of attachments){const title=String(ref.title||'');if(!title)continue;const at=text.indexOf(title,cursor);if(at>=0&&(!match||at<match.at||(at===match.at&&title.length>match.title.length)))match={ref,title,at}}
  if(!match){parts.push({type:'text',text:text.slice(cursor)});break}
  if(match.at>cursor)parts.push({type:'text',text:text.slice(cursor,match.at)});
  parts.push({type:'reference',id:match.ref.id});cursor=match.at+match.title.length;
 }
 return parts;
}

export function captureMessageParts(root,refs=[],fallback=''){
 if(!root)return messagePartsFromText(fallback,refs);
 const known=new Set(refs.map(r=>String(r.id))),parts=[];
 function visit(node){if(node.nodeType===3){parts.push({type:'text',text:node.nodeValue||''});return}if(node.nodeType!==1)return;if(node.classList.contains('agent-inline-ref--pending'))return;const id=node.dataset?.refId;if(id&&known.has(id)){parts.push({type:'reference',id});return}if(node.tagName==='BR'){parts.push({type:'text',text:'\n'});return}if((node.tagName==='DIV'||node.tagName==='P')&&parts.length)parts.push({type:'text',text:'\n'});for(const child of node.childNodes)visit(child)}
 for(const node of root.childNodes)visit(node);
 return parts.length?parts:messagePartsFromText(fallback,refs);
}
