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
 const api={presets,dimensions,board};
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(root)root.CalendarCollages=api;
})(typeof window==='undefined'?null:window);
