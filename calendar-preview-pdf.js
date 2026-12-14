/* Only the temporary print DOM is compressed. Keep the saved project and normal export intact. */
(function(){'use strict';
 const previewDpi=105,cssDpi=96,jpegQuality=.65;
 const clamp=value=>Math.min(1,Math.max(0,value));
 function imagePlan({nw,nh,fw,fh,fit='cover',x=.5,y=.5}){
  if(![nw,nh,fw,fh].every(n=>Number.isFinite(n)&&n>0))return null;
  let sx=0,sy=0,sw=nw,sh=nh;
  const density=previewDpi/cssDpi;
  if(fit==='cover'){
   const scale=Math.max(fw/nw,fh/nh);
   sw=Math.min(nw,fw/scale);sh=Math.min(nh,fh/scale);
   sx=(nw-sw)*clamp(x);sy=(nh-sh)*clamp(y);
  }
  const scale=Math.min(1,fw*density/sw,fh*density/sh);
  if(scale>=.995)return null;
  return {sx,sy,sw,sh,width:Math.max(1,Math.round(sw*scale)),height:Math.max(1,Math.round(sh*scale))};
 }
 function position(value){
  const n=Number.parseFloat(value);
  return value?.endsWith('%')&&Number.isFinite(n)?clamp(n/100):.5;
 }
 function corsImage(src,cache){
  if(!cache.has(src))cache.set(src,new Promise(resolve=>{
   const image=new Image();
   const finish=ok=>{clearTimeout(timer);image.onload=image.onerror=null;resolve(ok?image:null)};
   const timer=setTimeout(()=>finish(false),2500);
   image.crossOrigin='anonymous';image.onload=()=>finish(true);image.onerror=()=>finish(false);image.src=src;
  }));
  return cache.get(src);
 }
 const hasAlpha=(ctx,canvas)=>{
  const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  for(let i=3;i<data.length;i+=4)if(data[i]<255)return true;
  return false;
 };
 function encode(image,plan){
  const canvas=document.createElement('canvas');
  canvas.width=plan.width;canvas.height=plan.height;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  if(!ctx)return null;
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(image,plan.sx,plan.sy,plan.sw,plan.sh,0,0,plan.width,plan.height);
  return canvas.toDataURL(hasAlpha(ctx,canvas)?'image/webp':'image/jpeg',jpegQuality);
 }
 async function compress(root){
  const cache=new Map();
  const result={compressed:0,skipped:root.querySelectorAll('.photo-slot iframe').length};
  const jobs=[...root.querySelectorAll('.photo-slot img')].flatMap(img=>{
   const src=img.currentSrc||img.src;
   if(!src||src.startsWith('data:image/svg+xml'))return [];
   if(!img.naturalWidth){result.skipped++;return [];}
   const box=img.getBoundingClientRect(), computed=getComputedStyle(img);
   const [px,py]=computed.objectPosition.split(/\s+/);
   const dimensions={nw:img.naturalWidth,nh:img.naturalHeight,fw:box.width,fh:box.height,fit:computed.objectFit,x:position(px),y:position(py)};
   const plan=imagePlan(dimensions);
   return plan?[{img,src,plan,dimensions}]:[];
  });
  // Limit simultaneous large raster decodes on phones.
  let next=0;
  async function worker(){
   while(next<jobs.length){
    const {img,src,plan,dimensions}=jobs[next++];
    try{
     const url=new URL(src,location.href);
     const remote=['http:','https:'].includes(url.protocol)&&url.origin!==location.origin;
     const source=remote?await corsImage(src,cache):img;
     if(!source?.naturalWidth){result.skipped++;continue;}
     const actual=source===img?plan:imagePlan({...dimensions,nw:source.naturalWidth,nh:source.naturalHeight});
     if(!actual)continue;
     const encoded=encode(source,actual);
     if(!encoded||encoded==='data:,'){result.skipped++;continue;}
     if(src.startsWith('data:')&&encoded.length>=src.length)continue;
     img.src=encoded;
     try{if(img.decode)await img.decode()}catch{img.src=src;result.skipped++;continue;}
     result.compressed++;
    }catch{result.skipped++;}
   }
  }
  await Promise.all(Array.from({length:Math.min(4,jobs.length)},worker));
  return result;
 }
 if(typeof module==='object'&&module.exports)module.exports={imagePlan};
 if(typeof window!=='undefined')window.CalendarPreviewPDF={compress};
})();
