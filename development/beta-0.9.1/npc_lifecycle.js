/* beta 0.9.1 NPC lifecycle — Phase 2. Integration: replace ONLY annual
 * blocks in begin51/begin52 with lifecycle091() at begin51's original position.
 * Preserve all remaining wrapper logic. Do not append a second annual hook.
 */
function createNpcLifecycle091(ctx) {
  const active = a => a.role === '生徒' && a.alive !== false && !a.departed;
  const meta = a => {
    a.npc091 ??= {};
    a.npc091.entryWeek ??= null;
    a.npc091.graduatedWeek ??= a.departureReason === '卒業' ? (a.departureWeek ?? null) : null;
    a.npc091.career ??= a.npc?.goal ?? null;
    a.npc091.clubHistory ??= [];
    return a.npc091;
  };
  function alumni() {
    return ctx.people().filter(a => a.role === '生徒' && a.alive !== false &&
      a.departed && a.departureReason === '卒業');
  }
  function lifecycle() {
    const p = ctx.player(), w = ctx.week();
    if (!p || !Number.isInteger(w) || w < 0) return false;
    const y = Math.min(2, Math.floor(w / 52));
    // Migration: unknown legacy boundary state is treated as already processed.
    p.lifecycle091 ??= {lastAcademicYear: y};
    const state = p.lifecycle091;
    state.lastAcademicYear ??= y;
    for (const a of ctx.people().filter(a => a.role === '生徒')) meta(a);
    if (![52,104].includes(w) || state.lastAcademicYear >= y) return false;
    if (state.lastAcademicYear !== y - 1) return false;
    const students = ctx.people().filter(active);
    const clubs = new Set();
    p.classNo = ctx.classNumber(y + 1);
    for (const a of students) {
      ctx.ensureNpc(a);
      const m = meta(a), club = a.npc.club;
      if (club && club !== '帰宅部') clubs.add(club);
      if (a.year >= 3) {
        if (club && club !== '帰宅部') {
          m.clubHistory.push({club, endWeek:w, reason:'卒業'});
          ctx.leave(a.id,'卒業');
        }
        ctx.depart(a,'卒業');
        m.graduatedWeek = w;
        m.career ??= a.npc.goal ?? null;
      } else {
        a.year++;
        a.classNo = ctx.classNumber(a.year);
        // Existing birthday processing owns age.
      }
    }
    for (let i=0;i<3;i++) {
      const a=ctx.addStudent();
      ctx.ensureNpc(a);
      a.year=1; a.classNo=ctx.classNumber(1); a.age=15;
      meta(a).entryWeek=w;
      const club=a.npc.club;
      if (club && club !== '帰宅部') {
        clubs.add(club);
        // Existing NPC club assignment is already authoritative.
      }
    }
    ctx.rotateTeacher();
    ctx.reconcile();
    for (const club of clubs) ctx.elect(club);
    state.lastAcademicYear=y;
    return true;
  }
  return {lifecycle,alumni};
}
// Adapter for the existing classic-script lexical environment.
function npcContext091() {
  return {
    player:()=>p, people:()=>people, week:()=>week,
    classNumber:y=>classNumber082(y), ensureNpc:a=>npc51(a),
    addStudent:()=>add('生徒'), depart:(a,r)=>depart52(a,r),
    join:(id,c)=>clubJoin091(id,c), leave:(id,r)=>clubLeave091(id,r),
    reconcile:()=>clubReconcile091(), elect:c=>clubElect091(c),
    rotateTeacher:()=>{const t=people.filter(a=>a.role==='教師'&&!a.departed);
      const h=t.find(a=>a.job==='担任'); if(h)h.job='教科担当';
      if(t.length)pick(t).job='担任';}
  };
}
function lifecycle091(){return createNpcLifecycle091(npcContext091()).lifecycle();}
function alumni091(){return createNpcLifecycle091(npcContext091()).alumni();}
