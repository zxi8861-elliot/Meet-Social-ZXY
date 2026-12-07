// Deterministic examples for the interactive prototype; no model is called here.
export function detectHumanReview(text, project, references = []) {
  if (/目标人群|受众/.test(text) && !project?.audience && !project?.legacy?.snapshot?.handbook?.audience) {
    return {type:'missing', title:'补充目标人群', description:'当前项目中没有找到目标人群。补充后可以让结果更贴合需求。', field:'目标人群'};
  }
  if (references.length >= 2 && /选择|选哪个|不确定|帮我决定|多个|哪一/.test(text)) {
    return {type:'choice', title:'选择本次参考素材', description:'当前有多个参考素材，请选择本次优先使用的素材。', options:references.map(r=>({id:r.id,title:r.title}))};
  }
  return null;
}
export function extractProjectMemory(text) {
  const match=String(text).trim().match(/(?:请)?(?:记住|今后|以后|始终|一直)(?:[，,:：\s]*)(.{2,200})/);
  return match?.[1]?.trim() || '';
}
export function findOutOfScopeProject(text, currentId, projects) {
  const current=projects.find(p=>p.id===currentId);return projects.find(p=>p.id!==currentId && ((p.project && String(text).includes(p.project)) || (p.brand && p.brand!==current?.brand && String(text).includes(p.brand))));
}

export function lookupDemoKnowledge(text, project) {
  if (!/(查看|查找|看看|有哪些|是什么)/.test(text) || !project) return null;
  const assets=project.assets||[];
  const candidates=[
    [/品牌色|配色/, '品牌色', a=>Boolean(a.color)],
    [/字体/, '字体', a=>a.kind==='字体'],
    [/logo|标识/i, 'Logo', a=>/logo/i.test(a.kind||'')],
    [/商品/, '商品', a=>a.group==='商品库']
  ];
  const match=candidates.find(([pattern])=>pattern.test(text));
  if(!match)return null;
  const items=assets.filter(match[2]).filter(a=>!a.prohibited).map(a=>a.name+(a.color?' '+a.color:''));
  return {title:match[1],items};
}
