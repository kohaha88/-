
// β0.9.1 club module — Phase 2
function clubRosterSync091(c){
 if(!c)return 0;
 const z=c.roster091??={membersById:{},lastReconcileWeek:-1,seeded:false};
 let members=student51().filter(a=>a.npc?.club===c.name&&a.year>=1&&a.year<=3);
 if(!z.seeded){
  z.seeded=true;
  for(let y=1;y<=3;y++){
   if(members.some(a=>a.year===y))continue;
   let a=student51().find(a=>a.year===y&&(!a.npc?.club||a.npc.club==='帰宅部'));
   if(!a){a=add('生徒');npc51(a);a.year=y;a.classNo=classNumber082(y);a.age=Math.max(15,Math.min(18,p.age+y-grade()));}
   a.npc.club=c.name;members.push(a);
  }
 }
 const ids=new Set(members.map(a=>a.id));
 for(const [id,m] of Object.entries(z.membersById))if(![...ids].some(x=>String(x)===id)){m.active=false;m.leftWeek??=week;}
 for(const a of members){
  const m=z.membersById[a.id]??={joinedWeek:week,skill:clamp(rand(25,65)+(a.year-1)*10),role:'一般部員',respect:rand(30,70),active:true};
  m.active=true;delete m.leftWeek;
 }
 c.members=[...ids];z.lastReconcileWeek=week;
 clubRoles091(c,members);return c.members.length;
}
function clubRoles091(c,members){
 const z=c.roster091.membersById;
 const sorted=members.slice().sort((a,b)=>b.year-a.year||z[b.id].skill-z[a.id].skill||a.id-b.id);
 const roles=['部長','副部長'];
 for(const role of roles){
  let keep=sorted.find(a=>z[a.id].role===role);
  if(p.clubRole===role||c.role===role){for(const a of sorted)if(z[a.id].role===role)z[a.id].role='一般部員';continue;}
  if(!keep){keep=sorted.find(a=>!roles.includes(z[a.id].role));if(keep)z[keep.id].role=role;}
  for(const a of sorted)if(a!==keep&&z[a.id].role===role)z[a.id].role='一般部員';
 }
}
function clubJoin091(personId,clubName){
 const a=people.find(x=>x.id===personId);if(!eligible51(a)||a.role!=='生徒'||!clubName||clubName==='帰宅部')return false;
 npc51(a);if(a.npc.club&&a.npc.club!=='帰宅部'&&a.npc.club!==clubName)return false;
 a.npc.club=clubName;clubReconcile091();return true;
}
function clubLeave091(personId,reason){
 const a=people.find(x=>x.id===personId);if(!a||a.role!=='生徒'||!a.npc)return false;
 for(const c of p.clubs61||[]){const m=c.roster091?.membersById[personId];if(m?.active){m.active=false;m.leftWeek=week;m.reason=reason||'離脱';}c.members=c.members.filter(id=>id!==personId);}
 a.npc.club='帰宅部';return true;
}
function clubReconcile091(){const c=p.clubs61?.at(-1);return c&&c.end===undefined&&c.name===p.club&&!p.retired?clubRosterSync091(c):0;}
function clubElect091(clubName){const c=p.clubs61?.at(-1);if(!c||c.name!==clubName||c.end!==undefined||p.retired)return false;clubRosterSync091(c);return true;}
function clubRelation091(a,c){const m=c?.roster091?.membersById[a.id];return {position:a.year>grade()?'先輩':a.year<grade()?'後輩':'同級生',respect:m?.respect??50,bond:a.bond??0};}
const drawClubBase091=drawClub61;
drawClub61=function(){drawClubBase091();const c=p.clubs61?.at(-1);if(!c?.roster091)return;const el=document.createElement('section');el.innerHTML='<h3>部員詳細</h3>'+[...c.members].map(id=>{const a=people.find(x=>x.id===id),m=c.roster091.membersById[id];if(!a||!m)return '';const q=clubRelation091(a,c);return '<p>'+names(a.name)+' ／ '+a.year+'年・'+q.position+' ／ '+esc(m.role)+' ／ 実力 '+m.skill+' ／ 尊敬 '+q.respect+' ／ 親密 '+q.bond+'</p>';}).join('');$('menuContent60').appendChild(el);};
