// Display only information carried by the product; don't invent missing metadata.
export function productMeta(product={}) {
 const rawPrice=product.price??product.current;
 let price='价格未记录';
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
 const imageCount=count===null?'图片数未记录':count+' 张图';
 const creatorValue=product.creatorName??product.creator??product.createdBy;
 const creator=typeof creatorValue==='string'&&creatorValue.trim()?creatorValue.trim():creatorValue?.name||'未记录';
 const updatedValue=product.updatedAt??product.updateTime??product.updated;
 let updated='未记录';
 if(typeof updatedValue==='string'&&updatedValue.trim())updated=updatedValue.trim().replace('T',' ').replace(/:\d{2}(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/,'');
 return {price,imageCount,creator,updated};
}
