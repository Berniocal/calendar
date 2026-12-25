const assert=require('node:assert/strict');
const test=require('node:test');
const C=require('../calendar-collages.js');
test('Every collage partitions the entire photo region in 2–4 nonoverlapping frames, before internal gutters',()=>{
 assert.equal(Object.keys(C.presets).length,15);
 const distinct=new Set();
 for(const [id,p] of Object.entries(C.presets)){
  const [w,h]=C.dimensions(p.rects);
  assert.ok(p.count>=2&&p.count<=4,id);
  assert.equal(p.rects.length,p.count,id);
  assert.ok(Math.abs(w-1)<1e-8&&Math.abs(h-1)<1e-8,id);
  assert.ok(Math.abs(p.rects.reduce((sum,[x,y,a,b])=>sum+a*b,0)-1)<1e-8,id+' fills area');
  for(const [i,[x,y,a,b]] of p.rects.entries()){
   assert.ok(x>=-1e-8&&y>=0&&a>0&&b>0&&x+a<=w+1e-8&&y+b<=h+1e-8,id);
   for(const [j,[X,Y,A,B]] of p.rects.entries()){
    if(i===j)continue;
    assert.ok(x+a<=X+1e-8||X+A<=x+1e-8||y+b<=Y+1e-8||Y+B<=y+1e-8,`${id} frames ${i} and ${j}`);
   }
  }
  assert.equal((C.board(id,Array(p.count).fill('photo')).match(/collage-fit-cell/g)||[]).length,p.count);
  const fingerprint=p.rects.map(r=>r.map(n=>n.toFixed(5)).join(',')).sort().join(';');
  assert.ok(!distinct.has(fingerprint),id+' is distinct');distinct.add(fingerprint);
 }
});
test('Requested large left/right image and smaller upper/lower images retain slot order',()=>{
 const left=C.presets['ratio-triple-mixed-left'].rects,right=C.presets['ratio-triple-mixed-right'].rects;
 assert.ok(left[0][2]>left[1][2]);
 assert.equal(left[0][3],1);
 assert.ok(left[1][3]>left[2][3]);
 assert.ok(left[2][1]>left[1][1]&&right[0][0]>right[1][0]);
 assert.equal(left[1][2],left[2][2]);
});
