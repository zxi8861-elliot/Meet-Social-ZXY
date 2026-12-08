// Fill missing product fields with stable data for the interactive prototype.
export function productMeta(product={}) {
 const rawPrice=product.price??product.current;
 const seed=Array.from(String(product.id||product.name||'商品')).reduce((sum,char)=>sum+char.codePointAt(0),0);
 let price='¥'+[99,129,199,269,329,459][seed%6];
 if(typeof rawPrice==='string'&&rawPrice.trim())price=rawPrice.trim();
 else if(typeof rawPrice==='number'&&Number.isFinite(rawPrice))price=String(rawPrice);
 else if(rawPrice&&typeof rawPrice==='object'&&rawPrice.amount!=null&&rawPrice.amount!==''){
  const currency=rawPrice.currency||'';
  const symbol={CNY:'¥',RMB:'¥',USD:'$',EUR:'€',GBP:'£'}[currency];
  price=symbol?symbol+rawPrice.amount:String(rawPrice.amount)+(currency?' '+currency:'');
 }
 let count=Number.isInteger(product.imageCount)&&product.imageCount>=0?product.imageCount:null;
 if(count===null&&Array.isArray(product.images))count=product.images.length;
 if(count===null&&Array.isArray(product.scenes))count=product.scenes.length+(product.image?1:0);
 const imageCount=(count===null?1+seed%4:count)+' 张图';
 const creatorValue=product.creatorName??product.creator??product.createdBy;
 const creator=typeof creatorValue==='string'&&creatorValue.trim()?creatorValue.trim():creatorValue?.name||['张希','李佳','王敏'][seed%3];
 const updatedValue=product.updatedAt??product.updateTime??product.updated;
 let updated=['2026-11-19 14:30','2026-11-23 10:15','2026-11-26 16:40'][seed%3];
 if(typeof updatedValue==='string'&&updatedValue.trim())updated=updatedValue.trim().replace('T',' ').replace(/:\d{2}(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/,'');
 return {price,imageCount,creator,updated};
}
