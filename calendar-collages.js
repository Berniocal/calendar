/* Collage templates partition a normalized photo area; no outer letterboxing.
   Real photos keep their intrinsic aspect ratio through the existing cover/contain settings.
   A small shared gutter is inserted only on internal edges. */
(function(root){
 'use strict';
 const sideBySide=(split=.5)=>[[0,0,split,1],[split,0,1-split,1]];
 const stacked=(split=.5)=>[[0,0,1,split],[0,split,1,1-split]];
 const mosaic=(split=.60,upper=.64)=>[[0,0,split,1],[split,0,1-split,upper],[split,upper,1-split,1-upper]];
 const mirror=rects=>rects.map(([x,y,w,h])=>[1-x-w,y,w,h]);
 const tripleRows=(split,largeTop)=>largeTop?
  [[0,0,1,split],[0,split,.5,1-split],[.5,split,.5,1-split]]:
  [[0,0,.5,split],[.5,0,.5,split],[0,split,1,1-split]];
 const grid=(split=.5)=>[[0,0,.5,split],[.5,0,.5,split],[0,split,.5,1-split],[.5,split,.5,1-split]];
 // Stable identifiers and slot ordering are part of saved projects.
 const variants={
  'ratio-portraits':{cs:'Dvě stejně velké vedle sebe',en:'Two equal side by side',rects:sideBySide()},
  'ratio-landscapes':{cs:'Dvě vedle sebe · mírně širší vlevo',en:'Two side by side · slightly wider left',rects:sideBySide(.57)},
  'ratio-landscape-stack':{cs:'Dvě nad sebou · větší nahoře',en:'Two stacked · larger above',rects:stacked(.64)},
  'ratio-portrait-landscape':{cs:'Užší vlevo + širší vpravo',en:'Narrow left + wide right',rects:sideBySide(.36)},
  'ratio-landscape-portrait':{cs:'Širší vlevo + užší vpravo',en:'Wide left + narrow right',rects:sideBySide(.64)},
  'ratio-triple-portrait':{cs:'Tři vedle sebe',en:'Three side by side',rects:[[0,0,1/3,1],[1/3,0,1/3,1],[2/3,0,1/3,1]]},
  'ratio-triple-mixed-left':{cs:'Velká vlevo + dvě menší',en:'Large left + two smaller',rects:mosaic()},
  'ratio-triple-mixed-right':{cs:'Velká vpravo + dvě menší',en:'Large right + two smaller',rects:mirror(mosaic())},
  'ratio-triple-portrait-bottom':{cs:'Dvě vyšší nahoře + široká dole',en:'Two taller above + wide below',rects:tripleRows(.65,false)},
  'ratio-triple-portrait-top':{cs:'Široká nahoře + dvě vyšší dole',en:'Wide above + two taller below',rects:tripleRows(.35,true)},
  'ratio-triple-landscape-top':{cs:'Velká nahoře + dvě malé dole',en:'Large above + two smaller below',rects:tripleRows(.64,true)},
  'ratio-four-landscapes':{cs:'Čtyři stejně velké (2 × 2)',en:'Four equal (2 × 2)',rects:grid()},
  'ratio-four-portraits':{cs:'Čtyři (větší spodní řada)',en:'Four (larger lower row)',rects:grid(.39)},
  'ratio-four-mixed-rows':{cs:'Čtyři (větší horní řada)',en:'Four (larger upper row)',rects:grid(.64)},
  'ratio-four-mixed-checker':{cs:'Střídavě užší a širší',en:'Alternating narrow and wide',rects:[[0,0,.36,.5],[.36,0,.64,.5],[0,.5,.64,.5],[.64,.5,.36,.5]]}
 };
 function dimensions(rects){
  return [Math.max(...rects.map(([x,y,w])=>x+w)),Math.max(...rects.map(([x,y,w,h])=>y+h))];
 }
 function board(id,parts,schematic=false){
  const preset=variants[id];if(!preset)return parts.join('');
  const tag=schematic?'span':'div',cell=schematic?'i':'div';
  const edge=n=>{
   // Only interior edges receive an inset. Round tiny float errors at 0/1.
   return Math.abs(n)<1e-8?'0':`calc(${100*n}% + var(--collage-half-gutter))`;
  };
  const geometry=([x,y,w,h])=>`left:${edge(x)};top:${edge(y)};right:${edge(1-x-w)};bottom:${edge(1-y-h)}`;
  return `<${tag} class="collage-fit-board">`+preset.rects.map((rect,i)=>`<${cell} class="collage-fit-cell" style="${geometry(rect)}">${parts[i]}</${cell}>`).join('')+`</${tag}>`;
 }
 const presets=Object.fromEntries(Object.entries(variants).map(([id,v])=>[id,{...v,css:'collage-fixed',count:v.rects.length}]));
 // Adaptive choices partition the existing photo region. An exact 4:3
 // anchor is solved in physical units, then the remaining frames are scored
 // against normal portrait/landscape camera ratios.
 const target={p:3/4,l:4/3,w:16/9,t:9/16},allowed=Object.values(target);
 const X=(a,b)=>['x',a,b],Y=(a,b)=>['y',a,b];
 const shapes={
  'row2':{tree:X(0,1),cs:'Dvě vedle sebe',en:'Two side by side'},
  'stack2':{tree:Y(0,1),cs:'Dvě nad sebou',en:'Two stacked'},
  'row3':{tree:X(0,X(1,2)),cs:'Tři vedle sebe',en:'Three side by side'},
  'stack3':{tree:Y(0,Y(1,2)),cs:'Tři nad sebou',en:'Three stacked'},
  'left3':{tree:X(0,Y(1,2)),cs:'Velká vlevo + dvě menší',en:'Large left + two smaller'},
  'right3':{tree:X(Y(1,2),0),cs:'Velká vpravo + dvě menší',en:'Large right + two smaller'},
  'top3':{tree:Y(0,X(1,2)),cs:'Jedna nahoře + dvě dole',en:'One above + two below'},
  'bottom3':{tree:Y(X(1,2),0),cs:'Dvě nahoře + jedna dole',en:'Two above + one below'},
  'row4':{tree:X(X(0,1),X(2,3)),cs:'Čtyři vedle sebe',en:'Four side by side'},
  'stack4':{tree:Y(Y(0,1),Y(2,3)),cs:'Čtyři nad sebou',en:'Four stacked'},
  'rows4':{tree:Y(X(0,1),X(2,3)),cs:'Čtyři ve dvou řadách',en:'Four in two rows'},
  'columns4':{tree:X(Y(0,1),Y(2,3)),cs:'Čtyři ve dvou sloupcích',en:'Four in two columns'},
  'left4':{tree:X(0,Y(1,Y(2,3))),cs:'Jedna vlevo + tři vpravo',en:'One left + three right'},
  'right4':{tree:X(Y(1,Y(2,3)),0),cs:'Tři vlevo + jedna vpravo',en:'Three left + one right'},
  'top4':{tree:Y(0,X(1,X(2,3))),cs:'Jedna nahoře + tři dole',en:'One above + three below'},
  'bottom4':{tree:Y(X(1,X(2,3)),0),cs:'Tři nahoře + jedna dole',en:'Three above + one below'},
  'leftgrid4':{tree:X(0,X(1,Y(2,3))),cs:'Dvě svislé + dvojice',en:'Two columns + a stacked pair'},
  'rightgrid4':{tree:X(X(Y(2,3),1),0),cs:'Dvojice + dvě svislé',en:'Stacked pair + two columns'},
  'topgrid4':{tree:Y(0,Y(1,X(2,3))),cs:'Dvě vodorovné + dvojice',en:'Two rows + a side-by-side pair'},
  'bottomgrid4':{tree:Y(Y(X(2,3),1),0),cs:'Dvojice + dvě vodorovné',en:'Side-by-side pair + two rows'}
 };
 const count=t=>Number.isInteger(t)?1:count(t[1])+count(t[2]);
 const ideal=(t,r)=>Number.isInteger(t)?r[t]:t[0]==='x'?ideal(t[1],r)+ideal(t[2],r):1/(1/ideal(t[1],r)+1/ideal(t[2],r));
 const nearest=r=>allowed.reduce((best,a)=>Math.abs(Math.log(r/a))<Math.abs(Math.log(r/best))?a:best);
 const deviation=r=>Math.abs(Math.log(r/nearest(r)));
 const acceptable=rates=>rates.length>0&&rates.every(r=>deviation(r)<=Math.log(1.13))&&rates.some(r=>Math.abs(Math.log(r/(4/3)))<.02);
 function solve(tree,r,anchor,ratio,exact=true){
  // Width is in units of photo-area height, making the gutter's physical
  // width (.5% of region width) identical in both directions.
  const gap=.005*ratio,rects=[];
  function divide(t,x,y,w,h){
   if(!(w>0&&h>0))return false;
   if(Number.isInteger(t)){rects[t]=[x,y,w,h];return true}
   const [axis,a,b]=t,ra=ideal(a,r),rb=ideal(b,r),side=axis==='x';
   const span=(side?w:h)-gap;if(span<=0)return false;
   let first=span*(side?ra/(ra+rb):rb/(ra+rb));
   if(exact&&a===anchor)first=side?r[anchor]*h:w/r[anchor];
   if(exact&&b===anchor)first=span-(side?r[anchor]*h:w/r[anchor]);
   if(!(first>0&&first<span))return false;
   return side?divide(a,x,y,first,h)&&divide(b,x+first+gap,y,span-first,h):divide(a,x,y,w,first)&&divide(b,x,y+first+gap,w,span-first);
  }
  if(!divide(tree,0,0,ratio,1))return null;
  const rates=rects.map(([x,y,w,h])=>w/h);
  if(exact&&Math.abs(rates[anchor]-target.l)>1e-8)return null;
  return {rects:rects.map(([x,y,w,h])=>[x/ratio,y,w/ratio,h]),rates};
 }
 const cache=new Map();
 function candidates(ratio){
  const key=ratio.toFixed(7);
  if(cache.has(key))return cache.get(key);
  const all=[];
  for(const [name,shape] of Object.entries(shapes)){
   const n=count(shape.tree),codes=Object.keys(target);
   function visit(vector){
    if(vector.length<n){for(const c of codes)visit(vector+c);return}
    if(!vector.includes('l'))return;
    const r=[...vector].map(c=>target[c]);
    if(Math.abs(Math.log(ideal(shape.tree,r)/ratio))>.48)return;
    for(let anchor=0;anchor<n;anchor++){
     if(vector[anchor]!=='l')continue;
     const sol=solve(shape.tree,r,anchor,ratio);
     if(!sol||!acceptable(sol.rates))continue;
     const errors=sol.rates.map(deviation);
     // Leave a margin for subpixel rounding of narrow preview frames.
     if(Math.max(...errors)>Math.log(1.12))continue;
     const wide=sol.rates.filter(a=>[target.w,target.t].includes(nearest(a))).length;
     const smallest=Math.min(...sol.rects.map(([, ,w,h])=>w*h));
     if(smallest<.06)continue;
     const score=4*Math.max(...errors)+errors.reduce((a,b)=>a+b*b,0)+.075*wide;
     all.push({...sol,id:'smart-'+name+'-'+vector+'-'+anchor,name,score,wide,shape,anchor});
    }
   }
   visit('');
  }
  all.sort((a,b)=>a.score-b.score||a.id.localeCompare(b.id));
  // Deduplicate practically indistinguishable arrangements, then keep a mix
  // of layouts and several standard 4:3 / 3:4 combinations per photo count.
  const selected=[];
  for(const n of [2,3,4]){
   const seen=new Set(),pool=[];
   for(const c of all.filter(c=>c.rates.length===n)){
    const fingerprint=c.rects.map(rect=>rect.map(v=>Math.round(v*30)).join(',')).sort().join(';');
    if(seen.has(fingerprint))continue;
    seen.add(fingerprint);pool.push(c);
   }
   const picks=[],styles=new Set();
   for(const c of pool)if(!styles.has(c.name)){picks.push(c);styles.add(c.name);if(picks.length===5)break}
   for(const c of pool)if(picks.length<6&&!picks.includes(c))picks.push(c);
   selected.push(...picks.sort((a,b)=>a.score-b.score));
  }
  const result={selected,all};
  cache.set(key,result);if(cache.size>24)cache.delete(cache.keys().next().value);
  return result;
 }
 function smartPreset(id,ratio){
  const m=/^smart-([a-z0-9]+)-([plwt]{2,4})-([0-3])(?:-b(2[8-9]|[3-5][0-9]|60))?$/.exec(id||'');
  if(!m)return null;
  const [,name,vector,anchorStr,basis]=m,shape=shapes[name],anchor=+anchorStr;
  if(!shape||count(shape.tree)!==vector.length||vector[anchor]!=='l')return null;
  const r=[...vector].map(c=>target[c]);
  let sol=solve(shape.tree,r,anchor,ratio);
  // A saved choice survives changing the paper size. Refit the same topology
  // when possible, but retain its slot order and never discard a photo.
  if(!sol||!acceptable(sol.rates))sol=candidates(ratio).all.find(c=>c.name===name)||sol;
  if(!sol)sol=solve(shape.tree,r,anchor,ratio,false);
  if(!sol)return null;
  return {...shape,...sol,count:vector.length,css:'collage-fixed',smart:true,basis:basis?+basis:null};
 }
 function suggestions(ratio){return candidates(ratio).selected.map(c=>[c.id,{...c.shape,...c,count:c.rates.length,css:'collage-fixed',smart:true}])}
 function smartBoard(p,parts,schematic=false){
  const tag=schematic?'span':'div',cell=schematic?'i':'div';
  return `<${tag} class="collage-fit-board">`+p.rects.map(([x,y,w,h],i)=>`<${cell} class="collage-fit-cell" style="left:${100*x}%;top:${100*y}%;right:${100*(1-x-w)}%;bottom:${100*(1-y-h)}%">${parts[i]}</${cell}>`).join('')+`</${tag}>`;
 }
 const basisFor=id=>{const m=/-b(2[8-9]|[3-5][0-9]|60)$/.exec(id||'');return m&&String(id).startsWith('smart-')?+m[1]:null};
 const api={presets,dimensions,board,smartPreset,suggestions,smartBoard,acceptable,deviation,basisFor};
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(root)root.CalendarCollages=api;
})(typeof window==='undefined'?null:window);
