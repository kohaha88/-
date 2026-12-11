// β0.9.1 Phase 3 — NPC events; load after register734 and lifecycle module.
const npcRows091 = [
  [
    "welcome",
    "新入生に校内の案内を頼まれた",
    "new",
    12,
    5,
    8
  ],
  [
    "map",
    "新入生と教室の場所を確認した",
    "new",
    10,
    5,
    8
  ],
  [
    "advice",
    "後輩から授業の予習について相談された",
    "junior",
    12,
    5,
    12
  ],
  [
    "lunch",
    "後輩と昼食を取った",
    "junior",
    10,
    5,
    10
  ],
  [
    "mistake",
    "後輩への説明がうまく伝わらなかった",
    "junior",
    7,
    -5,
    12
  ],
  [
    "thanks",
    "以前助けた後輩からお礼を言われた",
    "closeJunior",
    8,
    5,
    16
  ],
  [
    "senior-note",
    "先輩から試験対策のノートを借りた",
    "senior",
    12,
    5,
    12
  ],
  [
    "senior-talk",
    "先輩に進路の悩みを聞いてもらった",
    "senior",
    10,
    5,
    12
  ],
  [
    "senior-distance",
    "先輩との会話で緊張してしまった",
    "senior",
    7,
    -5,
    12
  ],
  [
    "farewell",
    "卒業した先輩から近況を知らせる連絡が届いた",
    "recent",
    10,
    5,
    20
  ],
  [
    "career",
    "卒業生から進学先や就職先での生活を聞いた",
    "alumni",
    8,
    5,
    24
  ],
  [
    "reunion",
    "卒業した先輩と休日に再会した",
    "closeAlumni",
    6,
    10,
    26
  ],
  [
    "reply",
    "卒業した先輩への連絡になかなか返事が来なかった",
    "closeAlumni",
    6,
    -5,
    24
  ],
  [
    "memory",
    "卒業した先輩と学校での思い出を語り合った",
    "closeAlumni",
    8,
    5,
    24
  ],
  [
    "visit",
    "卒業した先輩が部活動の様子を見に来た",
    "clubAlumni",
    7,
    5,
    24
  ],
  [
    "handover",
    "後輩と部活動の引継ぎ資料を確認した",
    "clubJunior",
    10,
    5,
    16
  ],
  [
    "practice",
    "後輩に部活動の基本を教えた",
    "clubJunior",
    12,
    5,
    12
  ],
  [
    "conflict",
    "後輩と練習方針について意見が食い違った",
    "clubJunior",
    7,
    -5,
    16
  ],
  [
    "support",
    "卒業した先輩から大会への応援メッセージが届いた",
    "clubAlumni",
    8,
    5,
    24
  ],
  [
    "growth",
    "以前教えた後輩の成長を実感した",
    "closeJunior",
    8,
    5,
    20
  ]
];
function npcTargets091(mode){
 const active=student51(), alumni=alumni091(), g=grade();
 const junior=active.filter(a=>a.year<g), senior=active.filter(a=>a.year>g);
 const club=p.club, inClub=club&&club!=='帰宅部'&&!p.retired;
 const known=alumni.filter(a=>a.bond>=5);
 const clubOld=known.filter(a=>inClub&&a.npc091?.clubHistory?.some(h=>h.club===club));
 switch(mode){
 case 'new':return junior.filter(a=>a.npc091?.entryWeek!=null&&week-a.npc091.entryWeek<=8);
 case 'junior':return junior;
 case 'closeJunior':return junior.filter(a=>a.bond>=15);
 case 'senior':return senior;
 case 'recent':return known.filter(a=>week-(a.npc091?.graduatedWeek??a.departureWeek??-100)<=12);
 case 'alumni':return known;
 case 'closeAlumni':return known.filter(a=>a.bond>=20);
 case 'clubAlumni':return clubOld;
 case 'clubJunior':return inClub?junior.filter(a=>a.npc?.club===club):[];
 default:return [];
 }
}
for(const [id,title,mode,w,n,cool] of npcRows091){
 const alumniMode=['recent','alumni','closeAlumni','clubAlumni'].includes(mode);
 const clubMode=mode.startsWith('club');
 const major=clubMode?'部活動':alumniMode?'友情':'学校生活';
 register734('091:npc:'+id,clubMode?'部活':alumniMode?'友情':'学校',major,alumniMode?'卒業後交流':'先輩後輩',w,
 ()=>!!p&&week<156&&(alumniMode||school())&&npcTargets091(mode).length>0,
 ()=>{const a=pick(npcTargets091(mode));if(!a)return ['交流の予定がなくなった','変化なし'];bond(a,n);return [a.name+'：'+title,'関係 '+(n>0?'+':'')+n];},cool,0);
}
