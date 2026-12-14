/* Calendar Studio: Czech/US almanac, locale and independent calendar design.
   Czech namedays: czechdatasets.com (CC BY-SA 4.0), loaded from data/cz-names.js.
   US names are explicitly non-official daily name suggestions. */
(function(){'use strict';
const CS_MONTHS=['Leden','Únor','Březen','Duben','Květen','Červen','Červenec','Srpen','Září','Říjen','Listopad','Prosinec'];
const EN_MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const CS_WEEK=['Pondělí','Úterý','Středa','Čtvrtek','Pátek','Sobota','Neděle'];
const EN_WEEK=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const CS_SHORT=['PO','ÚT','ST','ČT','PÁ','SO','NE'];
const EN_SHORT=['SUN','MON','TUE','WED','THU','FRI','SAT'];
// Not a recognized US name-day calendar: inspirational common given names assigned by ordinal day.
const US_NAME_POOL=`Olivia,Noah,Emma,Liam,Charlotte,Oliver,Amelia,Elijah,Sophia,James,Isabella,William,Ava,Benjamin,Mia,Lucas,Evelyn,Henry,Luna,Theodore,Harper,Jack,Camila,Levi,Sofia,Alexander,Scarlett,Jackson,Elizabeth,Daniel,Victoria,Michael,Emily,Mason,Ella,Sebastian,Grace,Ethan,Chloe,Logan,Penelope,Owen,Layla,Samuel,Riley,Jacob,Nora,Asher,Lily,Aiden,Zoey,John,Hannah,Joseph,Aria,Wyatt,Ellie,David,Violet,Leo,Aurora,Luke,Hazel,Julian,Abigail,Hudson,Natalie,Grayson,Lucy,Matthew,Stella,Ezra,Leah,Gabriel,Ivy,Carter,Aubrey,Isaac,Willow,Jayden,Addison,Maverick,Audrey,Dylan,Elena,Lincoln,Naomi,Thomas,Paisley,Christopher,Claire,Josiah,Eliana,Andrew,Caroline,Joshua,Genesis,Nathan,Anna,Caleb,Allison,Ryan,Serenity,Adrian,Sarah,Miles,Ariana,Eli,Autumn,Nolan,Kennedy,Christian,Maya,Aaron,Alice,Cameron,Quinn,Ezekiel,Hailey,Colton,Elliana,Luca,Melody,Jonathan,Sadie,Isaiah,Julia,Charles,Ruby,Angel,Valentina,Cooper,Eva,Jeremiah,Clara,Easton,Adeline,Robert,Nevaeh,Jameson,Gianna,Brandon,Isla,Axel,Madelyn,Everett,Piper,Weston,Alexandra,Bennett,Emery,Silas,Lydia,Roman,Reagan,Jace,Josephine,Adriel,Sophie,Walker,Brielle,Carson,Madeline,George,Athena,Micah,Delilah,Rowan,Adalynn,Elias,Alaia,Connor,Raelynn,Nicholas,Kaylee,Declan,Ellery,Beau,Emerson,Adam,Melanie,Colin,Summer,Jason,Alina,Maxwell,Reese,Jasper,Adriana,Tristan,Juliette,Zachary,Elise,Jordan,Georgia,Tyler,Freya,Patrick,Margaret,Kevin,Cecilia,Brayden,Lucia,Diego,Juliana,Simon,Nina,Justin,Daisy,Brody,Ada,Chase,Olive,Emmett,June,Edward,Fiona,August,Amara,Cole,Maeve,Dean,Rose,Leonardo,Laila,Max,Remi,Victor,Eliza,Felix,Nyla,Peter,Hope,Grant,Blake,Oscar,Molly,Eric,Lucille,Timothy,Alana,Graham,Brooklyn,Arthur,Rebecca,Jude,Joanna,Bryce,Tessa,Dawson,Sienna,Emilio,Daniela,Beckett,Gabriella,Abraham,Jade,Alan,Nova,Steven,Bailey,Paul,Isabel,Camden,Faith,Leon,Jessica,Martin,Valerie,Richard,Callie,Joel,Trinity,Louis,Cora,Marcus,Alayna,Finn,Genevieve,Ericson,Rachel,Rafael,Kate,Anderson,Lola,Clayton,Annie,Jeremy,Marley,Derek,Celeste,Erick,Miriam,Kenneth,Sara,Leonel,Paige,Travis,Alison,Shawn,Rosalie,Raymond,Michelle,Jeffrey,Angela,Hector,Erin,Lawrence,Anastasia,Franklin,Morgan,Edgar,Alexis,Philip,Laura,Malcolm,Catherine,Spencer,Kimberly,Quentin,Andrea,Harvey,Bethany,Scott,Olga,Martin,Joyce,Dominic,Kristen,Cody,Melissa,Trenton,Vanessa,Brian,Whitney,Keith,Angela,Phillip,Candace,Albert,Bridget,Wayne,Veronica,Russell,Heather,Howard,Denise,Gerald,Janet,Roger,Sharon,Donald,Sandra,Anthony,Nancy,Kyle,Teresa,Wesley,Monica,Larry,Diana,Harold,Bonnie,Frederick,Amber,Leonard,April,Ray,Robin,Samuel,Judith,Bradley,Julie,Carl,Mary,Edwin,Jennifer,Bruce,Amy,Clifford,Nicole,Ronald,Stephanie,Patrick,Deborah,Lawrence,Patricia,Francis,Christine,Gregory,Carolyn,Robert,Christina,Andrew,Jacqueline,Timothy,Denise,Joseph,Victoria,Jonathan,Miranda,Daniel,Erica,Mason,Gloria,Frank,Marilyn,Sean,Cynthia,Neil,Elaine,Clinton,Joan,Stanley,Brenda,Nathaniel,Frances,Jeremy,Martha,George,Janice,Matthew,Linda`.split(',');
const pad=n=>String(n).padStart(2,'0');
const md=d=>`${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())}`;
const utc=(y,m,d)=>new Date(Date.UTC(y,m,d));
const plusDays=(d,n)=>new Date(d.getTime()+n*86400000);
const dayKey=d=>d.toISOString().slice(0,10);
const easterSunday=y=>{const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k+700)%7,m=Math.floor((a+11*h+22*l)/451),q=h+l-7*m+114;return utc(y,Math.floor(q/31)-1,(q%31)+1)};
const nth=(y,month,weekday,n)=>{const first=utc(y,month,1).getUTCDay();return utc(y,month,1+(7+weekday-first)%7+(n-1)*7)};
const last=(y,month,weekday)=>{const lastDate=utc(y,month+1,0);return utc(y,month,lastDate.getUTCDate()-(7+lastDate.getUTCDay()-weekday)%7)};
const event=(day,kind,cs,en)=>({day:dayKey(day),kind,cs,en});
const f=(y,m,d,kind,cs,en)=>event(utc(y,m-1,d),kind,cs,en);
const cache=new Map();
function buildYear(y){if(cache.has(y))return cache.get(y);const a=[];const add=(...args)=>a.push(f(y,...args));
// Czech public holidays in Law 245/2000 Sb.
add(1,1,'cz-holiday','Nový rok / Den obnovy samostatného českého státu','New Year / Czech Restoration Day');
add(5,1,'cz-holiday','Svátek práce','Labor Day');add(5,8,'cz-holiday','Den vítězství','Victory Day');
add(7,5,'cz-holiday','Cyril a Metoděj','Saints Cyril and Methodius Day');add(7,6,'cz-holiday','Den upálení mistra Jana Husa','Jan Hus Day');
add(9,28,'cz-holiday','Den české státnosti','Czech Statehood Day');add(10,28,'cz-holiday','Den vzniku samostatného československého státu','Czechoslovak Independence Day');
add(11,17,'cz-holiday','Den boje za svobodu a demokracii a Mezinárodní den studentstva','Struggle for Freedom and Democracy and International Students’ Day');
add(12,24,'cz-holiday','Štědrý den','Christmas Eve');add(12,25,'cz-holiday','Boží hod vánoční','Christmas Day');add(12,26,'cz-holiday','2. svátek vánoční','St. Stephen’s Day');
const easter=easterSunday(y);a.push(event(plusDays(easter,-2),'cz-holiday','Velký pátek','Good Friday'),event(plusDays(easter,1),'cz-holiday','Velikonoční pondělí','Easter Monday'));
// Selected Czech cultural and memorial days; dates do not imply a public day off.
add(1,6,'cz-important','Tři králové','Epiphany');add(1,16,'cz-important','Den památky Jana Palacha','Jan Palach Remembrance Day');
add(1,27,'cz-important','Den památky obětí holocaustu','Holocaust Remembrance Day');add(2,2,'cz-important','Hromnice','Candlemas');
add(2,14,'cz-important','Valentýn','Valentine’s Day');add(3,8,'cz-important','Mezinárodní den žen','International Women’s Day');
add(3,28,'cz-important','Den učitelů','Teachers’ Day');add(4,22,'cz-important','Den Země','Earth Day');
add(4,30,'cz-important','Pálení čarodějnic','Walpurgis Night');add(5,5,'cz-important','Květnové povstání českého lidu','Prague Uprising Remembrance');
add(5,15,'cz-important','Den rodin','International Day of Families');add(6,1,'cz-important','Den dětí','Children’s Day');
add(6,10,'cz-important','Památka obětí vyhlazení Lidic','Lidice Remembrance Day');add(6,27,'cz-important','Den památky obětí komunistického režimu','Day of Remembrance for Victims of Communism');
add(8,21,'cz-important','Památka okupace v roce 1968','1968 Invasion Remembrance');add(10,8,'cz-important','Památný den sokolstva','Sokol Memorial Day');
add(11,2,'cz-important','Dušičky','All Souls’ Day');add(11,11,'cz-important','Den válečných veteránů','Veterans Remembrance Day');
a.push(event(easter,'cz-important','Velikonoční neděle','Easter Sunday'));
a.push(event(nth(y,4,0,2),'cz-important','Den matek','Mother’s Day'));
a.push(event(nth(y,5,0,3),'cz-important','Den otců','Father’s Day'));
// Selected Roman Catholic days in the Czech calendar, distinct from public holidays.
// On overlapping dates we reuse the same label so the optional layers do not duplicate it.
add(1,6,'cz-catholic','Tři králové','Epiphany');
add(2,2,'cz-catholic','Hromnice','Candlemas');
add(8,15,'cz-catholic','Nanebevzetí Panny Marie','Assumption of Mary');
add(11,1,'cz-catholic','Všech svatých','All Saints’ Day');
add(11,2,'cz-catholic','Dušičky','All Souls’ Day');
add(12,25,'cz-catholic','Boží hod vánoční','Christmas Day');
for(const [offset,cs,en] of [
 [-46,'Popeleční středa','Ash Wednesday'],[-7,'Květná neděle','Palm Sunday'],
 [-3,'Zelený čtvrtek','Holy Thursday'],[-2,'Velký pátek','Good Friday'],
 [-1,'Bílá sobota','Holy Saturday'],[0,'Boží hod velikonoční','Easter Sunday'],
 [39,'Nanebevstoupení Páně','Ascension of the Lord'],[49,'Letnice','Pentecost'],
 [60,'Boží tělo','Corpus Christi']
])a.push(event(plusDays(easter,offset),'cz-catholic',cs,en));
const adventBase=utc(y,10,27);
a.push(event(plusDays(adventBase,(7-adventBase.getUTCDay())%7),'cz-catholic','1. neděle adventní','First Sunday of Advent'));
// US federal holidays; public holiday is always tagged on its actual date.
add(1,1,'us-holiday','Nový rok','New Year’s Day');
if(y>=2021)add(6,19,'us-holiday','Juneteenth – den osvobození','Juneteenth National Independence Day');
add(7,4,'us-holiday','Den nezávislosti USA','Independence Day');
add(11,11,'us-holiday','Den veteránů USA','Veterans Day');
add(12,25,'us-holiday','Vánoce','Christmas Day');
a.push(event(nth(y,0,1,3),'us-holiday','Den Martina Luthera Kinga','Martin Luther King Jr. Day'));
a.push(event(nth(y,1,1,3),'us-holiday','Den prezidentů USA','Washington’s Birthday (Presidents’ Day)'));
a.push(event(last(y,4,1),'us-holiday','Den památky padlých','Memorial Day'));
a.push(event(nth(y,8,1,1),'us-holiday','Svátek práce USA','Labor Day'));
a.push(event(nth(y,9,1,2),'us-holiday','Kolumbův den / Den původních obyvatel','Columbus Day / Indigenous Peoples’ Day'));
a.push(event(nth(y,10,4,4),'us-holiday','Díkůvzdání','Thanksgiving Day'));
// Selected widely observed American cultural and commemorative days.
add(2,2,'us-important','Hromnice USA','Groundhog Day');add(2,14,'us-important','Valentýn','Valentine’s Day');
add(3,17,'us-important','Den sv. Patrika','St. Patrick’s Day');add(4,22,'us-important','Den Země','Earth Day');
add(5,5,'us-important','Cinco de Mayo','Cinco de Mayo');add(6,14,'us-important','Den vlajky USA','Flag Day');
add(9,11,'us-important','Vzpomínka na 11. září','Patriot Day');add(9,17,'us-important','Den ústavy USA','Constitution Day');
add(10,31,'us-important','Halloween','Halloween');add(12,31,'us-important','Silvestr','New Year’s Eve');
a.push(event(nth(y,4,0,2),'us-important','Den matek USA','Mother’s Day'));
a.push(event(nth(y,5,0,3),'us-important','Den otců USA','Father’s Day'));
a.push(event(plusDays(nth(y,10,4,4),1),'us-important','Černý pátek','Black Friday'));
a.push(event(easter,'us-important','Velikonoční neděle','Easter Sunday'));
a.push(event(plusDays(nth(y,10,1,1),1),'us-important','Volební den USA','Election Day'));
// Inauguration Day in presidential inauguration years, not nationwide federal holiday.
if(y>=1900 && (y-2025)%4===0)add(1,20,'us-important','Inaugurace prezidenta USA','Inauguration Day');
// Observed federal dates (when fixed-date US holidays fall on weekends).
for(const [mo,da,cs,en] of [[1,1,'Nový rok USA (náhradní den)','New Year’s Day (observed)'],[6,19,'Juneteenth USA (náhradní den)','Juneteenth (observed)'],[7,4,'Den nezávislosti USA (náhradní den)','Independence Day (observed)'],[11,11,'Den veteránů USA (náhradní den)','Veterans Day (observed)'],[12,25,'Vánoce USA (náhradní den)','Christmas Day (observed)']]){
 if(mo===6&&y<2021)continue;const x=utc(y,mo-1,da);const wd=x.getUTCDay();if(wd===6&&mo!==1)a.push(event(plusDays(x,-1),'us-holiday',cs,en));else if(wd===0)a.push(event(plusDays(x,1),'us-holiday',cs,en));
}
// In some years Jan 1 of the *following* year is observed on Dec 31 of this year.
if(utc(y+1,0,1).getUTCDay()===6)a.push(event(utc(y,11,31),'us-holiday','Nový rok USA (náhradní den)','New Year’s Day (observed)'));
const m=new Map();for(const x of a){if(!m.has(x.day))m.set(x.day,[]);m.get(x.day).push(x)}cache.set(y,m);return m}
const isEn=s=>s.locale==='en-US';
function nameOfDay(d,s){const names=[];if(s.czNames){const cs=window.CALENDAR_CZ_NAMES?.[md(d)];if(cs)names.push({kind:'name-cz',text:isEn(s)?`CZ: ${cs}`:cs,title:isEn(s)?`Czech name day: ${cs}`:`Jmeniny: ${cs}`})}
 if(s.usNames){const y=d.getUTCFullYear(),idx=Math.floor((d-utc(y,0,1))/86400000);const name=US_NAME_POOL[idx%US_NAME_POOL.length];names.push({kind:'name-us',text:isEn(s)?`${name}*`:`US: ${name}*`,title:isEn(s)?`US name suggestion (unofficial): ${name}`:`Americké jméno dne (neoficiální): ${name}`})}return names}
const dayOrder={'name-cz':0,'name-us':1,'cz-holiday':2,'us-holiday':3,'cz-catholic':4,'cz-important':5,'us-important':6};
function dayItems(d,s){const items=nameOfDay(d,s);const events=buildYear(d.getUTCFullYear()).get(dayKey(d))||[];
 const active={'cz-holiday':s.czHolidays,'cz-catholic':s.czCatholic,'us-holiday':s.usHolidays,'cz-important':s.czImportant,'us-important':s.usImportant};
 const czEvents=new Map();
 for(const event of events)if(active[event.kind]){
  if(event.kind.startsWith('cz-')){
   const prior=czEvents.get(event.en);
   if(prior?.kind==='cz-holiday'||(prior&&event.kind!=='cz-catholic'))continue;
   if(prior)items.splice(items.indexOf(prior),1);
  }
  const label=isEn(s)?event.en:event.cs;
  const item={kind:event.kind,text:label,title:event.kind==='cz-holiday'&&event.cs==='Boží hod vánoční'&&!isEn(s)?'Boží hod vánoční (1. svátek vánoční)':label};
  if(event.kind.startsWith('cz-'))czEvents.set(event.en,item);
  items.push(item);
 }return items.sort((a,b)=>dayOrder[a.kind]-dayOrder[b.kind])}
const shortCs={
  'Nový rok / Den obnovy samostatného českého státu':['Nový rok / Obnova ČR'],
  'Den vzniku samostatného československého státu':['Vznik Československa','Vznik ČSR','ČSR 1918'],
  'Den upálení mistra Jana Husa':['Den mistra Jana Husa','Jan Hus'],
  'Den památky obětí komunistického režimu':'Oběti komunismu',
  'Den památky obětí holocaustu':'Oběti holocaustu',
  'Den památky Jana Palacha':'Jan Palach',
  'Květnové povstání českého lidu':'Květnové povstání',
  'Památka obětí vyhlazení Lidic':'Památka Lidic',
  'Památka okupace v roce 1968':'Okupace 1968',
  'Den válečných veteránů':['Váleční veteráni','Veteráni ČR','Vet. ČR'],
  'Den veteránů USA':['Veteráni USA','Vet. USA'],
  'Mezinárodní den žen':'MDŽ',
  'Den české státnosti':'Státnost ČR',
  'Cyril a Metoděj':'Cyril, Metoděj',
  '1. neděle adventní':'1. neděle adventu',
  'Velikonoční pondělí':'Velik. pondělí',
  'Velikonoční neděle':'Velik. neděle',
  'Boží hod velikonoční':'Boží hod velik.',
  '2. svátek vánoční':['2. sv. vánoční','2. sv. Vánoc'],
  'Kolumbův den / Den původních obyvatel':['Kolumbův den / Původní obyvatelé','Kolumbus / Původní obyv.'],
  'Nový rok USA (náhradní den)':'Nový rok USA (náhr.)',
  'Den nezávislosti USA (náhradní den)':'Nezávislost USA (náhr.)',
  'Vánoce USA (náhradní den)':'Vánoce USA (náhr.)',
  'Den veteránů USA (náhradní den)':'Veteráni USA (náhr.)',
  'Juneteenth USA (náhradní den)':'Juneteenth USA (náhr.)'
 };
const shortEn={
  'International Women’s Day':'Women’s Day',
  'International Day of Families':'Families Day',
  'Assumption of Mary':'Mary’s Assumption',
  'Constitution Day':'US Constitution',
  'Czechoslovak Independence Day':['Czechoslovak Independence','Czechoslovakia 1918','ČSR 1918'],
  'Juneteenth National Independence Day':'Juneteenth',
  'Washington’s Birthday (Presidents’ Day)':'Presidents’ Day',
  'Martin Luther King Jr. Day':'MLK Day',
  'Columbus Day / Indigenous Peoples’ Day':['Columbus / Indigenous Peoples’ Day','Columbus / Indigenous','Columbus / Indig.'],
  'New Year’s Day (observed)':'New Year’s (obs.)',
  'Independence Day (observed)':'Independence Day (obs.)',
  'Christmas Day (observed)':'Christmas (obs.)',
  'Veterans Day (observed)':'Veterans (obs.)',
  'Juneteenth (observed)':'Juneteenth (obs.)',
  'Struggle for Freedom and Democracy and International Students’ Day':['Freedom & Democracy / Students’ Day','Freedom, Democracy / Students'],
  'New Year / Czech Restoration Day':'New Year / Czech Restoration',
  'Jan Palach Remembrance Day':'Jan Palach Day',
  'Holocaust Remembrance Day':'Holocaust Memorial',
  'Prague Uprising Remembrance':'Prague Uprising',
  'Day of Remembrance for Victims of Communism':'Communism Victims',
  'Saints Cyril and Methodius Day':'Cyril & Methodius',
  'Czech Statehood Day':'Czech Statehood',
  'Veterans Day':['US Veterans','Veterans'],
  'Veterans Remembrance Day':['War Veterans','CZ Veterans']
 };

// Calendar-grid labels requested by the owner. The day detail still carries
// the full official name, including the two observances on 17 November.
const fixedCsGridLabels={
 'Nanebevstoupení Páně':'Nanebevstoupení',
 'Nanebevzetí Panny Marie':'Nanebevzetí P.M.',
 'Den boje za svobodu a demokracii a Mezinárodní den studentstva':'Den svobody'
};
function labelOptions(item,s){
 const short=(isEn(s)?shortEn:shortCs)[item.text];
 const names=item.kind==='name-cz'||item.kind==='name-us';
 return [...new Set([item.text,...(short?[short].flat():[]),...(names&&item.text.includes(' a ')?[item.text.replace(' a ', ', ')]:[])])];
}
function extraHTML(d,s,esc,weekly=false){
 const items=dayItems(d,s);if(!items.length)return '';
 const title=items.map(x=>x.title).join(' • ');
 return `<span class="day-extras${weekly?' week-extras':''}" title="${esc(title)}">${items.map(item=>{
  const fixed=!isEn(s)?fixedCsGridLabels[item.text]:null;
  const labels=fixed?[fixed]:labelOptions(item,s);
  return `<span class="day-extra ${item.kind}" title="${esc(item.title)}" data-labels="${esc(JSON.stringify(labels))}"${fixed?' data-one-line':''}>${esc(fixed||item.text)}</span>`;
 }).join('')}</span>`;
}

let labelCanvas;
const px=value=>Number.parseFloat(value)||0;
function labelTextShapes(choices,font,measure,width,wrap=true){
 const shapes=[];
 for(const text of choices){
  const one=measure(text);
  if(one<=width){shapes.push({text,width:one,height:font.line});continue;}
  if(!wrap)continue;
  const words=text.split(/\s+/);
  // Find the fewest complete lines that fit. Narrow Split pages often
  // have vertical space available even when two lines are not enough.
  const breaks=Array(words.length+1).fill(null);
  breaks[words.length]={lines:[],width:0,cost:0};
  for(let i=words.length-1;i>=0;i--){
   for(let j=i;j<words.length;j++){
    const line=words.slice(i,j+1).join(' '),len=measure(line);
    if(len>width)break;
    const rest=breaks[j+1];if(!rest||rest.lines.length>=4)continue;
    const weakBreak=j+1<words.length&&(/^[a-zá-ž]$/i.test(words[j])||words[j]==='/');
    const cost=rest.cost+(width-len)**2+(weakBreak?width**2:0);
    const option={lines:[line,...rest.lines],width:Math.max(len,rest.width),cost};
    const best=breaks[i];
    if(!best||option.lines.length<best.lines.length||option.lines.length===best.lines.length&&cost<best.cost)breaks[i]=option;
   }
  }
  const split=breaks[0];
  if(split)shapes.push({text:split.lines.join('\n'),width:split.width,height:split.lines.length*font.line});
 }
 return shapes;
}
// In a grid, entries stack. In a weekly view they can share a line.
function occupied(shapes,width,rowGap,colGap,inline){
 if(!shapes.length)return 0;
 if(!inline)return shapes.reduce((h,x)=>h+x.height,0)+rowGap*(shapes.length-1);
 let height=0,col=0,row=0;
 for(const x of shapes){
  if(col&&col+colGap+x.width>width){height+=row+rowGap;col=0;row=0;}
  col+=(col?colGap:0)+x.width;row=Math.max(row,x.height);
 }
 return height+row;
}
function chooseLabels(options,{width,space,rowGap,colGap,inline}){
 if(options.some(list=>!list.length))return null;
 const height=shapes=>occupied(shapes,width,rowGap,colGap,inline);
 // Plan space for every entry before spending spare space on its long form.
 const score=(a,b)=>inline?a.width-b.width:a.height-b.height;
 const picked=options.map(list=>list.reduce((best,x)=>score(x,best)<0?x:best));
 if(height(picked)>space)return null;
 for(let i=0;i<picked.length;i++){
  const minimum=picked[i];
  for(const candidate of options[i]){
   picked[i]=candidate;
   if(height(picked)<=space)break;
   picked[i]=minimum;
  }
 }
 return picked;
}
// Return the size and result together, so very tight cells still render
// complete text instead of dropping entries or showing an overflow counter.
function fitScale(attempt){
 for(const scale of [1,.93,.84,.74,.62]){
  const result=attempt(scale);if(result)return {scale,result};
 }
 let lower=0,upper=.62,best=null;
 for(let i=0;i<16;i++){
  const scale=(lower+upper)/2,result=attempt(scale);
  if(result){lower=scale;best={scale,result};}else upper=scale;
 }
 return best;
}
function fitCalendarLabels(root){
 const rows=[...root.querySelectorAll('.datecell .day-extras,.week-details .day-extras')];
 const grids=[...root.querySelectorAll('.month-grid')];
 if(!rows.length&&!grids.length)return;
 const records=rows.map(row=>{
  const inline=row.classList.contains('week-extras');
  const cell=row.closest('.datecell,.week-day');
  const items=[...row.querySelectorAll('.day-extra')];
  delete cell.dataset.labelMode;
  for(const label of items){label.style.removeProperty('--fit-scale');label.style.removeProperty('--fit-line');}
  return {row,inline,cell,items};
 });
 // Keep one number size for the whole grid, reserving room below the
 // date for names and events even on an especially shallow print format.
 for(const grid of grids){
  grid.style.removeProperty('--date-number-limit');
  if(grid.closest('.sheet'))delete grid.closest('.sheet').dataset.shallowMonth;
 }
 // Give a shallow grid the space it needs by compacting its surrounding
 // heading/margins, not by moving individual days or changing photo crops.
 const shallow=grids.flatMap(grid=>{
  const sheet=grid.closest('.sheet'),cell=grid.querySelector('.datecell');
  if(!sheet||!cell)return [];
  const w=sheet.getBoundingClientRect().width,h=cell.getBoundingClientRect().height;
  const density=grid.querySelector('.name-cz')&&grid.querySelector('.name-us') ? .056 : .039;
  return w>0&&h>0&&h<density*w?[sheet]:[];
 });
 for(const sheet of shallow)sheet.dataset.shallowMonth='true';
 const limits=grids.flatMap(grid=>{
  const num=grid.querySelector('.date-number');if(!num)return [];
  const cell=num.parentElement,box=cell.getBoundingClientRect();
  if(!box.height)return [];
  const style=getComputedStyle(cell),size=px(getComputedStyle(num).fontSize);
  if(!size)return [];
  const range=document.createRange();range.selectNodeContents(num);
  const heightPerPx=Math.max(1,num.getBoundingClientRect().height/size,range.getBoundingClientRect().height/size);
  const room=box.height-px(style.borderTopWidth)-px(style.borderBottomWidth)-px(style.paddingTop);
  const bothNames=grid.querySelector('.name-cz')&&grid.querySelector('.name-us');
  const share=grid.querySelector('.day-extra') ? (bothNames ? .42 : .51) : .81;
  const limit=Math.max(.6,(room*share-.6)/heightPerPx);
  return size>limit?[{grid,limit}]:[];
 });
 for(const {grid,limit} of limits)grid.style.setProperty('--date-number-limit',limit+'px');
 if(!rows.length)return;
 labelCanvas??=document.createElement('canvas').getContext('2d');
 if(!labelCanvas)return;
 const shapesCache=new Map();
 const measured=(k,width,scale,leading,wrap)=>{
  const size=k.size*scale,line=size*leading;
  const key=JSON.stringify([k.choices,k.family,k.weight,k.style,k.spacing,width,size,line,wrap&&!k.oneLine]);
  if(shapesCache.has(key))return shapesCache.get(key);
  labelCanvas.font=`${k.style} ${k.weight} ${size}px ${k.family}`;
  const measure=str=>labelCanvas.measureText(str).width+k.spacing*Array.from(str).length;
  const shapes=labelTextShapes(k.choices,{line},measure,width,wrap&&!k.oneLine);
  shapesCache.set(key,shapes);
  return shapes;
 };
 const fontInfo=label=>{
  const k=getComputedStyle(label);
  return {size:px(k.fontSize),family:k.fontFamily,weight:k.fontWeight,style:k.fontStyle,spacing:px(k.letterSpacing),
          choices:JSON.parse(label.dataset.labels),oneLine:label.hasAttribute('data-one-line'),isName:label.matches('.name-cz,.name-us')};
 };
 const writeLabel=(label,shape,actualSize,baseSize,leading)=>{
  label.textContent=shape.text;
  label.style.setProperty('--fit-scale',String(actualSize/baseSize));
  label.style.setProperty('--fit-line',actualSize*leading+'px');
 };
 // Batch all geometry reads before writing any labels to avoid forced
 // layout on each date, and group the namedays by their month grid.
 const months=new Map(),weekly=[];
 for(const meta of records){
  const {row,inline,cell,items}=meta,box=cell.getBoundingClientRect();
  if(!(box.width>0&&box.height>0))continue;
  const cs=getComputedStyle(cell),rs=getComputedStyle(row);
  const fonts=items.map(fontInfo);
  const note=cell.querySelector(inline?'.week-note':'.note');
  const allowance=note?px(getComputedStyle(note).lineHeight)+px(getComputedStyle(note).marginTop)+px(cs.rowGap):0;
  if(inline){
   const b=row.parentElement.getBoundingClientRect(),width=Math.max(1,b.width-.8),space=Math.max(1,b.height-.9);
   weekly.push({...meta,fonts,allowance,modes:[
    {name:'normal',width,space,inline,leading:1.18,rowGap:px(rs.rowGap)+.1,colGap:px(rs.columnGap)+.2},
    {name:'tight',width,space,inline,leading:1.08,rowGap:.24,colGap:Math.max(.4,px(rs.columnGap)*.65)+.2}
   ]});
   continue;
  }
  const num=cell.querySelector('.date-number'),grid=cell.closest('.month-grid');
  const width=Math.max(1,box.width-px(cs.paddingLeft)-px(cs.paddingRight)-px(cs.borderLeftWidth)-px(cs.borderRightWidth)-.57);
  const before=px(cs.rowGap),rowGap=px(rs.rowGap)+.10;
  const space=box.bottom-px(cs.borderBottomWidth)-num.getBoundingClientRect().bottom-before-.78;
  const names=fonts.filter(x=>x.isName),events=fonts.filter(x=>!x.isName);
  const eventReserve=events.length
   ?Math.min(space*(events.length>2?.56:.49),(Math.min(5.1,Math.min(...events.map(x=>x.size))*.72)*1.13+rowGap)*events.length)
   :0;
  const record={...meta,fonts,names,events,width,space,rowGap,allowance,eventReserve};
  if(!months.has(grid)) months.set(grid,[]);
  months.get(grid).push(record);
 }
 for(const days of months.values()){
  const nameLeading=1.18,eventLeading=1.12;
  // Same name size, line height, and starting point for the whole month.
  // Longer names may wrap, but the first line never jumps or shrinks for a holiday.
  const monthFit=fitScale(scale=>{
   const layout=[];
   for(const c of days){
    const choices=c.names.map(k=>measured(k,c.width,scale,nameLeading,true));
    const picked=chooseLabels(choices,{...c,inline:false,space:c.space-c.eventReserve});
    if(!picked)return null;
    layout.push(picked);
   }
   return layout;
  });
  if(!monthFit)continue;
  const nameRef=(days.find(c=>c.names.length)?.names[0]?.size??0)*monthFit.scale;
  days.forEach((c,i)=>{
   const names=monthFit.result[i];
   const used=occupied(names,c.width,c.rowGap,0,false)+(names.length&&c.events.length?c.rowGap:0);
   const area={...c,inline:false,space:c.space-used};
   // Use smaller holiday type below the names. Preserve full ordinary
   // labels where possible, but prefer a compact form over three lines.
   const fonts=c.events.map(k=>({...k,size:Math.min(k.size*.89,nameRef?nameRef*.88:Infinity)}));
   const tryEvents=scale=>{
    const candidates=fonts.map(k=>measured(k,c.width,scale,eventLeading,true));
    const pick=options=>chooseLabels(options,{...area,space:area.space-c.allowance})||chooseLabels(options,area);
    return pick(candidates.map(options=>options.filter(x=>x.text.split('\n').length<=2)))||pick(candidates);
   };
   const eventFit=fitScale(tryEvents);
   if(!eventFit)return;
   c.cell.dataset.labelMode='stack';
   names.forEach((shape,j)=>writeLabel(c.items[j],shape,c.names[j].size*monthFit.scale,c.names[j].size,nameLeading));
   eventFit.result.forEach((shape,j)=>writeLabel(c.items[names.length+j],shape,fonts[j].size*eventFit.scale,c.events[j].size,eventLeading));
  });
 }
 for(const {row,cell,items,fonts,allowance,modes} of weekly){
  const fit=fitScale(scale=>{
   for(const mode of modes){
    const options=fonts.map(k=>measured(k,mode.width,scale,mode.leading,false));
    const labels=(allowance>0&&chooseLabels(options,{...mode,space:mode.space-allowance}))||chooseLabels(options,mode);
    if(labels)return {mode,labels};
   }
   return null;
  });
  if(!fit)continue;
  const {mode,labels}=fit.result;
  cell.dataset.labelMode=mode.name;
  row.style.setProperty('--dense-col-gap',Math.max(0,mode.colGap-.2)+'px');
  labels.forEach((shape,i)=>writeLabel(items[i],shape,fonts[i].size*fit.scale,fonts[i].size,mode.leading));
 }
}
function hasPublicHoliday(d,s){return dayItems(d,s).some(x=>x.kind==='cz-holiday'||x.kind==='us-holiday')}
function monthMarkup(s,month,esc,isoDate){const year=s.year,start=isEn(s)?utc(year,month,1).getUTCDay():(utc(year,month,1).getUTCDay()+6)%7;const short=isEn(s)?EN_SHORT:CS_SHORT;
const head=short.map((n,i)=>`<div class="day-label${(isEn(s)?[0,6].includes(i):i>4)?' weekend':''}">${n}</div>`).join('');
const weeks=Math.ceil((start+utc(year,month+1,0).getUTCDate())/7);
const cells=Array.from({length:weeks*7},(_,i)=>{const d=utc(year,month,1-start+i),within=d.getUTCMonth()===month,wd=d.getUTCDay(),weekend=wd===0||wd===6,note=s.notes[isoDate(d)]||'',data=isoDate(d),show=within||s.showOther;return `<div class="datecell ${within?'':'outside'} ${weekend?(wd===0?'sunday':'saturday'):''}${show&&hasPublicHoliday(d,s)?' has-holiday':''}" data-date="${data}">${show?`<span class="date-number">${d.getUTCDate()}</span>${extraHTML(d,s,esc)}`:''}${show&&note?`<span class="note">${esc(note)}</span>`:''}</div>`}).join('');return `<div class="month-grid" style="--calendar-weeks:${weeks}">${head}${cells}</div>`}
function usStart(y){const jan1=utc(y,0,1);return plusDays(jan1,-jan1.getUTCDay())}
function usWeeksInYear(y){return Math.floor((utc(y,11,31).getTime()-usStart(y).getTime())/86400000/7)+1}
function weekStart(s,idx,isoWeekStart){return isEn(s)?plusDays(usStart(s.year),idx*7):isoWeekStart(s.year,idx+1)}
function weekMarkup(s,index,esc,isoDate,isoWeekStart){const start=weekStart(s,index,isoWeekStart),weekDays=isEn(s)?EN_WEEK:CS_WEEK;return `<div class="week-grid">${weekDays.map((name,i)=>{const d=plusDays(start,i),date=isoDate(d),wd=d.getUTCDay(),weekend=wd===0||wd===6,hasHoliday=hasPublicHoliday(d,s);return `<div class="week-day ${weekend?'weekend':''}${hasHoliday?' has-holiday':''}" data-date="${date}"><span class="week-no">${d.getUTCDate()}</span><span class="week-name">${name}<small style="display:block;font-size:.78em;opacity:.55;font-weight:600">${isEn(s)?`${d.getUTCMonth()+1}/${d.getUTCFullYear()}`:`${d.getUTCMonth()+1}. ${d.getUTCFullYear()}`}</small></span><span class="week-details">${extraHTML(d,s,esc,true)}${s.notes[date]?`<span class="week-note">${esc(s.notes[date])}</span>`:''}</span></div>`}).join('')}</div>`}
function pageTitle(s,index){return s.kind==='monthly'?(isEn(s)?EN_MONTHS:CS_MONTHS)[index]:isEn(s)?`Week ${index+1}`:`Týden ${index+1}`}
function fmtDate(d,s){if(isEn(s))return `${d.getUTCMonth()+1}/${d.getUTCDate()}`;return `${d.getUTCDate()}.${d.getUTCMonth()+1}.`}
function pageLabel(s,page,isoWeekStart){if(s.kind==='monthly')return `${pageTitle(s,page)} ${s.year}`;const d=weekStart(s,page,isoWeekStart),e=plusDays(d,6);return `${isEn(s)?'Week':'Týden'} ${page+1} · ${fmtDate(d,s)}–${fmtDate(e,s)}`}
function monthTag(s,index,isoWeekStart){if(s.kind==='monthly')return pad(index+1);const start=weekStart(s,index,isoWeekStart),end=plusDays(start,6);if(isEn(s))return `${EN_MONTHS[start.getUTCMonth()]} ${start.getUTCDate()} – ${EN_MONTHS[end.getUTCMonth()]} ${end.getUTCDate()}`;return `${start.getUTCDate()}. ${CS_MONTHS[start.getUTCMonth()].toLowerCase()} – ${end.getUTCDate()}. ${CS_MONTHS[end.getUTCMonth()].toLowerCase()}`}
const UI_EN={
 'VLASTNÍ NÁSTĚNNÝ KALENDÁŘ':'CUSTOM WALL CALENDAR','Připraveno':'Ready','↓ Projekt JSON':'↓ Project JSON','↑ Načíst projekt':'↑ Import project','▣ Exportovat PDF':'▣ Export PDF','Vzhled kalendáře':'Calendar editor',
 'Kalendář':'Calendar','Rok':'Year','Typ kalendáře':'Calendar type','Měsíční':'Monthly','Týdenní':'Weekly','Formát stránky':'Page size','Čtverec · 30 × 30 cm':'Square · 30 × 30 cm','Čtverec · 21 × 21 cm':'Square · 21 × 21 cm','Nástěnný · 30 × 42 cm':'Wall · 30 × 42 cm','Nástěnný · 21 × 30 cm':'Wall · 21 × 30 cm','Panoráma · 20 × 50 cm':'Panorama · 20 × 50 cm','Orientace':'Orientation','Na výšku':'Portrait','Na šířku':'Landscape','Název kalendáře':'Calendar title','Podtitul':'Subtitle',
 'Styl stránky':'Page layout','Rozložení stránky a fotografií':'Photo and page layout','Rozložení fotografií a vzhled kalendářové tabulky můžete kombinovat libovolně.':'Mix any photo layout with any calendar grid design.','Klasický':'Classic','Magazín':'Magazine','Rozdělený':'Split','Minimalistický':'Minimal','Fotokoláž':'Photo collage','Plakát':'Poster','Vzhled kalendářové tabulky':'Calendar grid design','Čistý':'Clean','Moderní':'Modern','Elegantní':'Elegant','Výrazný':'Bold','Písmo':'Font','Bezpatkové':'Sans serif','Patkové':'Serif','Ozdobné':'Display','Strojopisné':'Monospace','Velikost hlavního textu':'Main text size','Velikost popisků':'Label sizes','Jmeniny':'Name days','Svátky':'Holidays','Významné dny':'Special days','Vlastní poznámky':'Personal notes','Jmeniny jsou první. Všechny zapnuté svátky a významné dny se vejdou i do tisku, delší názvy se podle místa zkrátí.':'Name days are shown first. Every enabled holiday and special day fits in print; long labels can be shortened.','Síla mřížky':'Grid lines','Bez čar':'No lines','Jemné':'Fine','Běžné':'Normal','Silné':'Thick',
 'Barvy':'Colors','Zvýraznění':'Accent','Text':'Text','Pozadí':'Background','Další možnosti':'Additional options','Popisek fotografie (město)':'Photo caption (city)','Zobrazit sousední dny měsíce':'Show dates from adjacent months','Zobrazit spodní popisek':'Show footer','Jazyk a kalendářní zvyklosti':'Language and week start','Čeština (pondělí první)':'Czech (Monday first)','English (US, Sunday first)':'English (US, Sunday first)','Jmeniny, svátky a významné dny':'Names, holidays and special days','České jmeniny':'Czech name days','V USA neexistuje jednotný oficiální jmenný kalendář; americká jména jsou pouze inspirativní návrhy.':'The USA has no official universal name-day calendar. US names here are only daily inspiration.','Americká jména (neoficiální)':'American names (unofficial)','Americké federální svátky':'US federal holidays','České významné dny':'Czech special days','Americké významné dny':'US special days',
 'Katolické svátky (včetně Dušiček)':'Catholic feast days (including All Souls’ Day)',
 'České svátky a dny pracovního klidu':'Czech public holidays',
 'Náhradní dny patří jen k americkým federálním svátkům.':'Observed days apply only to US federal holidays.',
 'Tisk a záloha':'Printing and backup','Kliknutím na konkrétní den v náhledu můžete doplnit vlastní text.':'Click any date in the preview to add a note.','Obnovit ukázkové fotky':'Restore sample photos','Smazat poznámky':'Clear notes','ŽIVÝ NÁHLED':'LIVE PREVIEW','Fotografie':'Photos','Fotografie na stránce':'Photos on this page','▣ Vložit obrázek ze schránky':'▣ Paste image from clipboard','Vrátit ukázku':'Restore sample','Použít na všechny stránky':'Apply to all pages','Přidat obrázek':'Add an image','JPG, PNG, WEBP · nebo':'JPG, PNG, WEBP · or','zobrazuje přes iframe':'shown in an iframe','Klikněte nebo sem přetáhněte fotku':'Click or drag a photo here','NEBO ODKAZ NA WEBU':'OR WEB LINK','Adresa obrázku / stránky':'Image / page URL','Použít':'Use','Přímý obrázek':'Direct image','Iframe stránky':'Page iframe','↗ Hledat fotky na Googlu':'↗ Find images on Google','Zkusit ukázkové iframe':'Try sample iframe','Úpravy fotografie':'Photo adjustments','Popisek města / obrázku':'City / image caption','Přizpůsobení fotografie':'Image fitting','Vyplnit prostor (ořez)':'Fill (crop)','Zobrazit celou fotografii':'Show full image','Výřez vodorovně':'Horizontal crop','Výřez svisle':'Vertical crop','O kalendáři':'About this calendar','PDF: jen tato stránka':'PDF: this page only','PDF: celý kalendář':'PDF: full calendar','POZNÁMKA V KALENDÁŘI':'CALENDAR NOTE','Den':'Day','Zrušit':'Cancel','Uložit poznámku':'Save note','Fotografie se nyní zobrazuje přes iframe.':'Image is now displayed in an iframe.','Pro tisk použitelná ukázka.':'Printable sample.','Tři králové':'Epiphany','Z Obrázků Google použijte':'From Google Images choose','(nikoli odkaz na výsledky vyhledávání) nebo přímo':'(not the search result URL), or','a Ctrl+V. Weby jako Google často zakazují vložení do iframe.':'and Ctrl+V. Websites such as Google commonly block iframe embedding.','Výřez funguje při režimu obrázku. U běžných webových iframe jej řídí vložená stránka.':'Crop controls work for images. Embedded websites control their own framing.'};
const textOriginal=new WeakMap();
function localizeUI(s){const isUS=isEn(s);document.documentElement.lang=isUS?'en-US':'cs';document.title=isUS?'Calendar Studio — custom wall calendars':'Kalendář Studio — nástěnné kalendáře';
 const roots=[document.querySelector('.app-header'),document.querySelector('.workspace'),document.querySelector('#noteBackdrop')].filter(Boolean);
 for(const root of roots){const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;while(node=walk.nextNode()){
 if(!textOriginal.has(node))textOriginal.set(node,node.nodeValue);
 const original=textOriginal.get(node),t=original.trim();if(!t||!UI_EN[t])continue;node.nodeValue=isUS?original.replace(t,UI_EN[t]):original;
 }}
 for(const el of document.querySelectorAll('#localeSeg [data-locale]'))el.classList.toggle('active',el.dataset.locale===s.locale);
 for(const el of document.querySelectorAll('#calendarStyleList [data-calendar-style]'))el.classList.toggle('active',el.dataset.calendarStyle===s.calendarStyle);
 const label=document.querySelector('#fontSizeLabel');if(label)label.textContent=`${s.fontSize||100}%`;
 const nameFontSizeLabel=document.querySelector('#nameFontSizeLabel');if(nameFontSizeLabel)nameFontSizeLabel.textContent=`${s.nameFontSize||100}%`;
 const holidayFontSizeLabel=document.querySelector('#holidayFontSizeLabel');if(holidayFontSizeLabel)holidayFontSizeLabel.textContent=`${s.holidayFontSize||100}%`;
 const importantFontSizeLabel=document.querySelector('#importantFontSizeLabel');if(importantFontSizeLabel)importantFontSizeLabel.textContent=`${s.importantFontSize||100}%`;
 const noteFontSizeLabel=document.querySelector('#noteFontSizeLabel');if(noteFontSizeLabel)noteFontSizeLabel.textContent=`${s.noteFontSize||100}%`;
 const slotText=document.querySelector('#activeSlotText'),selectedSlot=document.querySelector('#slotList .slot-choice.selected');if(slotText)slotText.textContent=(isUS?'Selected photo ':'Vybraná fotografie ')+String(Number(selectedSlot?.dataset.slot||0)+1);
 const preview=document.querySelector('#previewType');if(preview)preview.textContent=isUS?(s.kind==='monthly'?'/ MONTHLY':'/ WEEKLY'):(s.kind==='monthly'?'/ MĚSÍČNÍ':'/ TÝDENNÍ');
 const note=document.querySelector('#noteBackdrop p');if(note)note.textContent=isUS?'The note appears on this date and in the PDF export.':'Text se zobrazí v daném dni i v exportovaném PDF.';
 const txt=document.querySelector('#noteArea');if(txt)txt.placeholder=isUS?'Enter your note…':'Napište poznámku…';
}
function styleVars(s){const fonts={sans:"'DM Sans',Arial,sans-serif",serif:"Georgia,'Times New Roman',serif",display:"'Playfair Display',Georgia,serif",mono:"'Courier New',monospace"};const stroke={none:'0px',fine:'.055cqi',normal:'.11cqi',thick:'.22cqi'};const widths={A3:297,A4:210,A5:148,S30:300,S21:210,W30:300,W21:210,P20:200};const heights={A3:420,A4:297,A5:210,S30:300,S21:210,W30:420,W21:300,P20:500};const w=s.orientation==='landscape'?Math.max(widths[s.format]||210,heights[s.format]||297):Math.min(widths[s.format]||210,heights[s.format]||297);const density=Math.max(.65,Math.min(1,210/w));const size=k=>(Math.max(50,Math.min(200,Number(s[k])||100))/100).toFixed(2);return `--calendar-font:${fonts[s.fontFamily]||fonts.sans};--cal-scale:${(s.fontSize||100)/100};--grid-stroke:${stroke[s.gridLines]||stroke.normal};--event-density:${density.toFixed(3)};--names-scale:${size('nameFontSize')};--holidays-scale:${size('holidayFontSize')};--important-scale:${size('importantFontSize')};--notes-scale:${size('noteFontSize')};`}
window.CalendarFeatures={monthMarkup,weekMarkup,weekStart,usWeeksInYear,pageTitle,pageLabel,monthTag,localizeUI,styleVars,dayItems,fitCalendarLabels,easterSunday,US_NAME_POOL};
})();