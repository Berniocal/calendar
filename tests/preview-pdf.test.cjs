const assert=require('node:assert/strict');
const test=require('node:test');
const {imagePlan}=require('../calendar-preview-pdf.js');

test('sharing photo preserves the chosen cover crop at a smaller resolution',()=>{
 const geometry={nw:4000,nh:3000,fw:700,fh:350,fit:'cover',x:.37,y:.8};
 const result=imagePlan(geometry);
 assert.deepEqual(Object.fromEntries(Object.entries(result).map(([k,v])=>[k,Math.round(v)])),{sx:0,sy:800,sw:4000,sh:2000,width:766,height:383});
 const portrait=imagePlan({...geometry,nw:3600,nh:1800,fw:360,fh:480,x:1});
 assert.deepEqual(portrait,{sx:2250,sy:0,sw:1350,sh:1800,width:394,height:525});
});
test('contain preserves the original composition and aspect ratio',()=>{
 const result=imagePlan({nw:4000,nh:3000,fw:700,fh:350,fit:'contain',y:0});
 assert.deepEqual(result,{sx:0,sy:0,sw:4000,sh:3000,width:510,height:383});
 assert.equal(imagePlan({nw:200,nh:150,fw:700,fh:350,fit:'contain'}),null);
 assert.equal(imagePlan({nw:0,nh:1,fw:700,fh:350}),null);
});
