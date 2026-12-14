const assert = require('node:assert/strict');
const test = require('node:test');
global.window = global;
require('../data/cz-names.js');
require('../calendar-features.js');

const F = window.CalendarFeatures;
const cs = {locale:'cs', czNames:true, czHolidays:true};
const day = (date, settings = cs) => F.dayItems(new Date(date + 'T12:00:00Z'), settings);
const has = (date, text, settings) => day(date, settings).some(x => x.text === text);

test('Czech public holidays do not shift on weekends, and namedays survive them', () => {
 assert.deepEqual(day('2027-12-24').map(x=>x.text), ['Adam a Eva','Štědrý den']);
 assert.deepEqual(day('2027-12-25').map(x=>x.text), ['Boží hod vánoční']);
 assert.deepEqual(day('2027-12-26').map(x=>x.text), ['Štěpán','2. svátek vánoční']);
 assert.deepEqual(day('2027-12-31').map(x=>x.text), ['Silvestr']);
 assert.equal(has('2028-01-01','Nový rok / Den obnovy samostatného českého státu'), true);
 assert.equal(has('2027-11-11','Den veteránů USA'), false);
 assert.equal(has('2027-11-25','Díkůvzdání'), false);
 assert.equal(has('2027-12-24','Vánoce USA (náhradní den)',{...cs,usHolidays:true}), true);
 assert.equal(has('2027-12-31','Nový rok USA (náhradní den)',{...cs,usHolidays:true}), true);
 assert.equal(has('2027-03-26','Velký pátek'), true);
 assert.equal(has('2027-03-29','Velikonoční pondělí'), true);
});
test('Catholic days are optional, year-aware and not duplicated by another Czech layer', () => {
 const on = {...cs,czCatholic:true};
 assert.equal(has('2027-11-02','Dušičky'), false);
 assert.deepEqual(day('2027-11-02',on).map(x=>x.text), ['Tobiáš','Dušičky']);
 assert.deepEqual(day('2027-11-01',on).map(x=>x.text), ['Felix','Všech svatých']);
 for (const [date, text] of [
  ['2027-02-10','Popeleční středa'], ['2027-03-21','Květná neděle'],
  ['2027-03-25','Zelený čtvrtek'], ['2027-03-27','Bílá sobota'],
  ['2027-03-28','Boží hod velikonoční'], ['2027-05-06','Nanebevstoupení Páně'],
  ['2027-05-16','Letnice'], ['2027-05-27','Boží tělo'],
  ['2027-08-15','Nanebevzetí Panny Marie'],['2027-11-28','1. neděle adventní'],
  ['2028-04-16','Boží hod velikonoční'],['2028-12-03','1. neděle adventní'],
 ]) assert.equal(has(date,text,on),true,date);
 for(const date of ['2027-01-06','2027-02-02','2027-03-26','2027-03-28','2027-11-02','2027-12-25'])
  assert.equal(day(date,{...on,czImportant:true}).filter(x=>x.kind!=='name-cz'&&x.text!=='Den učitelů').length,1,date);
 assert.equal(has('2027-11-02','All Souls’ Day',{...on,locale:'en-US'}),true);
 assert.equal(day('2027-03-26',{...on,czHolidays:false}).some(x=>x.kind==='cz-catholic'),true);
});
test('the entire published Czech holiday set stays on its actual days', () => {
 for(const year of [2026,2027,2028,2040]) {
  const dates = [];
  for(let d=new Date(Date.UTC(year,0,1)); d.getUTCFullYear()===year; d.setUTCDate(d.getUTCDate()+1)){
   const items=F.dayItems(d,cs);
   for(const item of items.filter(x=>x.kind==='cz-holiday')){
    assert.doesNotMatch(item.text,/náhradní|USA/);
    dates.push(d.toISOString().slice(5,10));
   }
  }
  for(const date of ['01-01','05-01','05-08','07-05','07-06','09-28','10-28','11-17','12-24','12-25','12-26']) assert.ok(dates.includes(date),date);
  assert.equal(dates.length,13);
 }
});
test('compact monthly markup starts with both names, then holidays, then significant days', () => {
 const s={...cs,czCatholic:true,czImportant:true,usNames:true,usHolidays:true,year:2027,format:'A5',style:'split',notes:{'2027-12-24':'Poznámka'},nameFontSize:200,holidayFontSize:200};
 const render = m=>F.monthMarkup(s,m,x=>x,d=>d.toISOString().slice(0,10));
 const extract = (html,date)=>html.match(new RegExp('data-date="'+date+'".*?</div>'))[0];
 const christmasEve=extract(render(11),'2027-12-24');
 assert.deepEqual([...christmasEve.matchAll(/class="day-extra ([^"]+)"/g)].map(x=>x[1]),['name-cz','name-us','cz-holiday','us-holiday']);
 assert.match(christmasEve,/title="Jmeniny: Adam a Eva"/);
 assert.match(christmasEve,/title="Štědrý den"/);
 const souls=extract(render(10),'2027-11-02');
 assert.match(souls,/class="day-extra name-cz".*>Tobiáš<.*class="day-extra cz-catholic".*>Dušičky</);
 assert.doesNotMatch(souls,/has-holiday/);
 const autumn=extract(render(9),'2027-10-28');
 assert.match(autumn,/title="Den vzniku samostatného československého státu"/);
 assert.match(autumn,/Vznik Československa/);
 assert.match(autumn,/Vznik ČSR/);
});
test('weekly and full day details also list jmeniny first', () => {
 const stacked={...cs,czCatholic:true,czImportant:true,usNames:true,usHolidays:true,usImportant:true};
 const ordered=day('2027-11-11',stacked).map(x=>x.kind);
 assert.deepEqual(ordered,['name-cz','name-us','us-holiday','cz-important']);
 const week=F.weekMarkup({...stacked,year:2027,notes:{}},0,x=>x,d=>d.toISOString().slice(0,10),()=>new Date('2027-11-08T00:00:00Z'));
 const cell=week.match(/data-date="2027-11-11".*?<\/div>/)[0];
 assert.deepEqual([...cell.matchAll(/class="day-extra ([^"]+)"/g)].map(x=>x[1]),ordered);
});

test('all enabled entries, including namedays paired with movable holidays, reach the print grid', () => {
 const s={...cs,year:2027,czCatholic:true,czImportant:true,usNames:true,usHolidays:true,usImportant:true,notes:{},showOther:false};
 const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 for(let month=0;month<12;month++){
  const html=F.monthMarkup(s,month,esc,d=>d.toISOString().slice(0,10));
  assert.doesNotMatch(html,/more-events-counter|day-extra[^>]*\bhidden\b/);
  for(let d=new Date(Date.UTC(s.year,month,1)); d.getUTCMonth()===month; d.setUTCDate(d.getUTCDate()+1)){
   const key=d.toISOString().slice(0,10);
   const htmlCell=html.match(new RegExp('data-date="'+key+'".*?</div>'))[0];
   const expected=F.dayItems(d,s);
   assert.deepEqual([...htmlCell.matchAll(/class="day-extra ([^"]+)" title="([^"]+)"/g)].map(([,kind,title])=>[kind,title]),expected.map(x=>[x.kind,esc(x.title)]),key);
  }
 }
 for(const [date,expected] of [
  ['2027-05-06',['Radoslav','Nanebevstoupení Páně']],
  ['2027-05-27',['Valdemar','Boží tělo']],
  ['2027-07-05',['Metoděj','Cyril a Metoděj']],
 ]){
  assert.deepEqual(day(date,s).filter(x=>!x.kind.startsWith('us-')&&x.kind!=='name-us').map(x=>x.text),expected,date);
 }
 const may=F.monthMarkup(s,4,esc,d=>d.toISOString().slice(0,10)).match(/data-date="2027-05-06".*?<\/div>/)[0];
 assert.match(may,/Nanebevstoupení Páně/);
 assert.match(may,/&quot;Nanebevstoupení&quot;/);
 assert.doesNotMatch(may,/&quot;Vstoupení Páně&quot;/);
 assert.match(may,/>Nanebevstoupení<\/span>/);
 const august=F.monthMarkup(s,7,esc,d=>d.toISOString().slice(0,10)).match(/data-date="2027-08-15".*?<\/div>/)[0];
 assert.match(august,/>Nanebevzetí P\.M\.<\/span>/);
 assert.match(august,/title="Nanebevzetí Panny Marie"/);
 const november=F.monthMarkup(s,10,esc,d=>d.toISOString().slice(0,10)).match(/data-date="2027-11-17".*?<\/div>/)[0];
 assert.match(november,/Den svobody/);
 assert.match(november,/Mezinárodní den studentstva/);
 const january=F.monthMarkup(s,0,esc,d=>d.toISOString().slice(0,10)).match(/data-date="2027-01-01".*?<\/div>/)[0];
 assert.match(january,/Nový rok \/ Obnova ČR/);
});
