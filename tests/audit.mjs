import { chromium } from 'playwright';
import fs from 'node:fs';
const count=Number(process.argv[2]||10), start=Number(process.argv[3]||0);
if(![10,30,50,100,200,500,1000].includes(count)||!Number.isSafeInteger(start)||start<0)throw Error('Invalid inputs');
fs.mkdirSync('audit-results',{recursive:true});
const html=fs.readFileSync('index.html','utf8');
const browser=await chromium.launch({headless:true});
const rows=[];
try {
for(let seed=start;seed<start+count;seed++){
 const context=await browser.newContext();
 const page=await context.newPage();
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('dialog',async d=>{errors.push('dialog: '+d.message());await d.dismiss()});
 try{
 await page.addInitScript(seed=>{let x=(seed+1)>>>0;Math.random=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296};window.requestAnimationFrame=()=>0;},seed);
 await page.route('http://audit.local/**',route=>route.fulfill({contentType:'text/html; charset=utf-8',body:html}));
 await page.goto('http://audit.local/');
 const row=await page.evaluate(()=>{
 init(); const initial=p.s.slice(); $('launch').click(); paused=true;
 const ids=rules.map(r=>r.id), duplicateIds=ids.length-new Set(ids).size;
 let total=0,cap=0,range=0,seasonErrors=0,saveFailures=0;const frequencies={},categories={};
 for(let j=0;j<156;j++){
  while(slots.length&&!p.end){
   elapsed=slots.shift();newsAdvance832(Math.floor(elapsed/30*7));generate();
   if(p.revelation80?.pending){const q=p.revelation80.pending;resolve804(q.choices.length-1,q.id);if(p.revelation80?.pending)throw Error('Unresolved revelation');}
  }
  finish();
  if(events.length>7)cap++;
  if(p.s.some(x=>!Number.isFinite(x)||x<0||x>100))range++;
  for(const e of events){total++;const id=e.id05||'unclassified';frequencies[id]=(frequencies[id]||0)+1;categories[e.cat]=(categories[e.cat]||0)+1;const m=id.match(/^v734:season856:(\\d+)$/);if(m&&dateAt(e.day).getMonth()+1!==7+Math.floor((Number(m[1])-1)/10))seasonErrors++;const n=id.match(/^v734:season(857|888):(\d+)$/);if(n&&dateAt(e.day).getMonth()+1!==(n[1]==='857'?10:1)+Math.floor((Number(n[2])-1)/10))seasonErrors++;}
  if(j===20){if(!save42())saveFailures++;else {const old=JSON.stringify([week,p.s,events,slots]);resume42();if(old!==JSON.stringify([week,p.s,events,slots]))saveFailures++;}}
  if(p.end||j===155)break;
  week++;begin();paused=true;
 }
 const clubs=p.clubs61||[];const clubErrors=clubs.filter(c=>c.v888&&['tech','special','performance','motivation','trust','advisor','fatigue'].some(k=>!Number.isFinite(c.v888[k])||c.v888[k]<0||c.v888[k]>100)).length;return {clubErrors,clubHistory:clubs.map(c=>({name:c.name,start:c.start,end:c.end,profile:c.v888})),sportCareer:p.sport885,outcome:p.outcome,initial,final:p.s.slice(),weeks:week+1,end:p.end||'unfinished',total,cap,range,seasonErrors,saveFailures,duplicateIds,registered:ids.length,frequencies,categories,goal:p.goal,club:p.club,money:p.money,incidents:p.shock843?.history?.length||0,setbacks:p.arc844?.items?.length||0};
 });
 rows.push({seed,...row,errors});
 }catch(e){rows.push({seed,failed:true,errors:[...errors,String(e)]});}
 finally{await context.close();}
 fs.appendFileSync('audit-results/lives.jsonl',JSON.stringify(rows.at(-1))+'\n');
 console.log('Completed',seed,rows.at(-1).failed?'FAILED':rows.at(-1).end);
}
}finally{await browser.close();}
const valid=rows.filter(r=>!r.failed);
const frequencies={};for(const r of valid)for(const [id,n] of Object.entries(r.frequencies))frequencies[id]=(frequencies[id]||0)+n;
const stats=Array.from({length:6},(_,i)=>{const a=valid.map(r=>r.final[i]).sort((a,b)=>a-b),n=a.length,mean=n?a.reduce((s,x)=>s+x,0)/n:null;return {mean,median:n?(a[Math.floor((n-1)/2)]+a[Math.floor(n/2)])/2:null,min:a[0]??null,max:a.at(-1)??null,sd:n?Math.sqrt(a.reduce((s,x)=>s+(x-mean)**2,0)/n):null,initialMean:n?valid.reduce((s,r)=>s+r.initial[i],0)/n:null,at100:a.filter(x=>x===100).length,declined:valid.filter(r=>r.final[i]<r.initial[i]).length};});
const summary={requested:count,completed:valid.length,failed:rows.length-valid.length,events:valid.reduce((s,r)=>s+r.total,0),weeks:valid.reduce((s,r)=>s+r.weeks,0),ends:Object.fromEntries([...new Set(valid.map(r=>r.end))].map(e=>[e,valid.filter(r=>r.end===e).length])),stats,frequencies,violations:rows.filter(r=>r.failed||r.errors.length||r.cap||r.range||r.seasonErrors||r.saveFailures||r.clubErrors||r.duplicateIds||r.end==='unfinished').length};
fs.writeFileSync('audit-results/summary.json',JSON.stringify(summary,null,2));
const cols=['seed','end','weeks','total','cap','range','seasonErrors','saveFailures','duplicateIds','registered','goal','club','money','incidents','setbacks','failed','errors','initial','final'];
fs.writeFileSync('audit-results/lives.csv',cols.join(',')+'\n'+rows.map(r=>cols.map(k=>'"'+String(typeof r[k]==='object'?JSON.stringify(r[k]):r[k]??'').replaceAll('"','""')+'"').join(',')).join('\n'));
console.log(JSON.stringify(summary));if(summary.violations||valid.length!==count)process.exitCode=1;
