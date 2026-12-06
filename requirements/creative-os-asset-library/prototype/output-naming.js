export const namingVariables = ['客户品牌名称','项目名称','品类','地区','语言','投放渠道','版位','素材类型','画面比例','分辨率','日期时间','序号'];
export const namingFormatOptions = {
  地区:['原始值','中文','英文'],
  语言:['原始值','中文','英文'],
  素材类型:['原始值','中文','英文'],
  画面比例:['原始值','冒号（16:9）','下划线（16_9）','字母 x（16x9）'],
  日期时间:['YYYY-MM-DD','YYYYMMDD','YYYY-MM-DD HH:mm:ss'],
  序号:['1','01','001']
};
const translations={图片:'Image',视频:'Video',音频:'Audio',文本:'Text',中文:'Chinese',英语:'English',英文:'English',日语:'Japanese',韩语:'Korean',中国:'China',美国:'United States',日本:'Japan',韩国:'South Korea'};
function applyFormat(name,value,format,index,date){
  if(name==='日期时间'){
    const pad=n=>String(n).padStart(2,'0');
    const day=[date.getFullYear(),pad(date.getMonth()+1),pad(date.getDate())];
    if(format==='YYYYMMDD')return day.join('');
    if(format==='YYYY-MM-DD HH:mm:ss')return day.join('-')+' '+[pad(date.getHours()),pad(date.getMinutes()),pad(date.getSeconds())].join(':');
    return day.join('-');
  }
  if(name==='序号')return String(index+1).padStart(format==='001'?3:format==='01'?2:1,'0');
  if(name==='画面比例'){const ratio=String(value).split(' · ')[0];return format?.startsWith('下划线')?ratio.replace(':','_'):format?.startsWith('字母 x')?ratio.replace(':','x'):ratio;}
  if(format==='英文')return translations[value]||value;
  if(format==='中文')return Object.entries(translations).find(([,v])=>v===value)?.[0]||value;
  return value;
}
export function formatOutputName(rule,{fields=[],values={},output={},index=0,nodeParameters={},nodeData={}}={}){
  if(!rule?.trim())return '';
  const params=nodeParameters[output.id]||{},date=new Date();
  const system={'素材类型':output.type||'图片','画面比例':params.ratio||nodeData.ratio||'','分辨率':params.resolution||nodeData.resolution||'','日期时间':date,'序号':index+1};
  const vars={...system,...Object.fromEntries(fields.filter(f=>f.selected!==false).map(f=>[f.label,String(values[f.id]??'')]))};
  return rule.replace(/\{([^{}]+)\}/g,(match,name)=>Object.prototype.hasOwnProperty.call(vars,name)&&vars[name]!==''?String(applyFormat(name,vars[name],output.namingFormats?.[name],index,date)):match);
}
