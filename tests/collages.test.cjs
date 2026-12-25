const assert=require('node:assert/strict');
const test=require('node:test');
const C=require('../calendar-collages.js');
test('Every fixed collage contains 2–4 nonoverlapping exact 4:3 or 3:4 frames',()=>{
 assert.equal(Object.keys(C.presets).length,15);
 for(const [id,p] of Object.entries(C.presets)){
  const [w,h]=C.dimensions(p.rects);
  assert.ok(p.count>=2&&p.count<=4,id);
  assert.equal(p.rects.length,p.count,id);
  for(const [i,[x,y,a,b]] of p.rects.entries()){
   assert.ok(x>=-1e-8&&y>=0&&a>0&&b>0&&x+a<=w+1e-8&&y+b<=h+1e-8,id);
   assert.ok(Math.min(Math.abs(a/b-4/3),Math.abs(a/b-3/4))<1e-8,id);
   for(const [j,[X,Y,A,B]] of p.rects.entries()){
    if(i===j)continue;
    assert.ok(x+a<=X+1e-8||X+A<=x+1e-8||y+b<=Y+1e-8||Y+B<=y+1e-8,`${id} frames ${i} and ${j}`);
   }
  }
  assert.equal((C.board(id,Array(p.count).fill('photo')).match(/collage-fit-cell/g)||[]).length,p.count);
 }
});
test('Requested large portrait and smaller mixed frames appear in both mirrored variants',()=>{
 const left=C.presets['ratio-triple-mixed-left'].rects,right=C.presets['ratio-triple-mixed-right'].rects;
 assert.ok(left[0][2]>left[1][2]);
 assert.equal(left[0][2]/left[0][3],.75);
 assert.equal(left[1][2]/left[1][3],.75);
 assert.equal(left[2][2]/left[2][3],4/3);
 assert.ok(left[2][1]>left[1][1]&&right[0][0]>right[1][0]);
});
