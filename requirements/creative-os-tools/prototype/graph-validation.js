// 输入与输出的识别方式与工具配置面板一致：分别为无上游、无下游的节点。
export function validateGraph(nodes, edges) {
  const ids = new Set(nodes.map(node => node.id));
  const links = edges.filter(edge => ids.has(edge.source) && ids.has(edge.target));
  if (!nodes.some(node => !links.some(edge => edge.target === node.id))) return '缺乏必备的输入项';
  if (!nodes.some(node => !links.some(edge => edge.source === node.id))) return '缺乏必备的输出项';

  if (nodes.length > 1) {
    const seen = new Set([nodes[0].id]);
    let size = 0;
    while (size !== seen.size) {
      size = seen.size;
      links.forEach(edge => {
        if (seen.has(edge.source) || seen.has(edge.target)) {
          seen.add(edge.source);
          seen.add(edge.target);
        }
      });
    }
    if (seen.size !== ids.size) return '所选节点存在未连接的孤岛：' + nodes.filter(node => !seen.has(node.id)).map(node => node.data?.title || node.id).join('、') + '。请检查连线。';
  }
  const indegree = Object.fromEntries(nodes.map(node => [node.id, 0]));
  links.forEach(edge => indegree[edge.target]++);
  const queue = Object.keys(indegree).filter(id => !indegree[id]);
  let count = 0;
  while (queue.length) {
    const id = queue.pop();
    count++;
    links.filter(edge => edge.source === id).forEach(edge => {
      if (--indegree[edge.target] === 0) queue.push(edge.target);
    });
  }
  return count !== nodes.length ? '所选工作流存在循环引用，请检查节点连线。' : '';
}
