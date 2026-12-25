/* Fixed-ratio collage presets. All coordinates use an arbitrary common unit;
   the board scales uniformly into the available photo area, on screen and in print. */
(function(root){
 'use strict';
 const gap=.15, P=.75, L=4/3;
 const portrait=(x,y,w)=>[x,y,w,w/P], landscape=(x,y,w)=>[x,y,w,w/L];
 const row=ratios=>{let x=0;return ratios.map(r=>{const b=[x,0,r*4,4];x+=b[2]+gap;return b})};
 const rows=(ratios,columns)=>{
  // Equal-width rows with independent portrait/landscape heights.
  const cells=[];let y=0;
  for(const ratio of ratios){
   const h=4/ratio;for(let i=0;i<columns;i++)cells.push([i*(4+gap),y,4,h]);y+=h+gap;
  }return cells;
 };
 const mirror=rects=>{const w=Math.max(...rects.map(([x,y,a])=>x+a));return rects.map(([x,y,a,b])=>[w-x-a,y,a,b])};
 const mosaic=(topRatio,bottomRatio)=>{
  const w=4,topH=w/topRatio,bottomH=w/bottomRatio,h=topH+gap+bottomH,leftW=h*P;
  return [[0,0,leftW,h],[leftW+gap,0,w,topH],[leftW+gap,topH+gap,w,bottomH]];
 };
 const tripleRow=(pairRatio,singleRatio,bottom=true)=>{
  const w=4,wide=2*w+gap,h=w/pairRatio,fullH=wide/singleRatio;
  return bottom?[[0,0,w,h],[w+gap,0,w,h],[0,h+gap,wide,fullH]]:[[0,0,wide,fullH],[0,fullH+gap,w,h],[w+gap,fullH+gap,w,h]];
 };
 const fourMixed=()=>{const pH=4,lH=3,pW=pH*P,lW=pH*L;return [[0,0,pW,pH],[pW+gap,0,lW,pH],[0,pH+gap,lW,pH],[lW+gap,pH+gap,pW,pH]]};
 // Stable identifiers are part of saved projects, just like original presets.
 const variants={
  'ratio-portraits':{cs:'Dvě na výšku',en:'Two portraits',rects:row([P,P])},
  'ratio-landscapes':{cs:'Dvě na šířku',en:'Two landscapes',rects:row([L,L])},
  'ratio-landscape-stack':{cs:'Dvě na šířku nad sebou',en:'Two stacked landscapes',rects:rows([L,L],1)},
  'ratio-portrait-landscape':{cs:'Na výšku + na šířku',en:'Portrait + landscape',rects:row([P,L])},
  'ratio-landscape-portrait':{cs:'Na šířku + na výšku',en:'Landscape + portrait',rects:row([L,P])},
  'ratio-triple-portrait':{cs:'Tři na výšku vedle sebe',en:'Three portraits side by side',rects:row([P,P,P])},
  'ratio-triple-mixed-left':{cs:'Velká na výšku vlevo + dvě menší',en:'Large portrait left + two smaller',rects:mosaic(P,L)},
  'ratio-triple-mixed-right':{cs:'Velká na výšku vpravo + dvě menší',en:'Large portrait right + two smaller',rects:mirror(mosaic(P,L))},
  'ratio-triple-portrait-bottom':{cs:'Dvě na výšku + na šířku dole',en:'Two portraits + landscape below',rects:tripleRow(P,L)},
  'ratio-triple-portrait-top':{cs:'Na šířku nahoře + dvě na výšku',en:'Landscape above + two portraits',rects:tripleRow(P,L,false)},
  'ratio-triple-landscape-top':{cs:'Velká na šířku + dvě menší dole',en:'Large landscape + two smaller below',rects:tripleRow(L,L,false)},
  'ratio-four-landscapes':{cs:'Čtyři na šířku (2 × 2)',en:'Four landscapes (2 × 2)',rects:rows([L,L],2)},
  'ratio-four-portraits':{cs:'Čtyři na výšku (2 × 2)',en:'Four portraits (2 × 2)',rects:rows([P,P],2)},
  'ratio-four-mixed-rows':{cs:'Dvě na výšku + dvě na šířku',en:'Two portraits + two landscapes',rects:rows([P,L],2)},
  'ratio-four-mixed-checker':{cs:'Střídavě na výšku a na šířku',en:'Alternating portrait and landscape',rects:fourMixed()}
 };
 function dimensions(rects){
  return [Math.max(...rects.map(([x,y,w])=>x+w)),Math.max(...rects.map(([x,y,w,h])=>y+h))];
 }
 function board(id,parts,schematic=false){
  const preset=variants[id];if(!preset)return parts.join('');
  const [w,h]=dimensions(preset.rects),tag=schematic?'span':'div',cell=schematic?'i':'div';
  const geometry=([x,y,a,b])=>`left:${100*x/w}%;top:${100*y/h}%;width:${100*a/w}%;height:${100*b/h}%`;
  return `<${tag} class="collage-fit-board" style="--board-ratio:${w/h}">`+preset.rects.map((rect,i)=>`<${cell} class="collage-fit-cell" style="${geometry(rect)}">${parts[i]}</${cell}>`).join('')+`</${tag}>`;
 }
 const presets=Object.fromEntries(Object.entries(variants).map(([id,v])=>[id,{...v,css:'collage-fixed',count:v.rects.length}]));
 const api={presets,dimensions,board};
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(root)root.CalendarCollages=api;
})(typeof window==='undefined'?null:window);
