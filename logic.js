// Scores are stored as integers 0..50; 42 means 4.2. No floating point comparisons.
export const MAX_STUDENTS = 51;
export const SCORE_VALUES = Array.from({length:51}, (_,i)=>i);
export const formatScore = n => (n/10).toFixed(1);
export function validateBallot(scores, students) {
  const seen = new Set();
  if (!scores || typeof scores !== 'object' || Array.isArray(scores)) return 'Baholar noto‘g‘ri shaklda.';
  for (const [id, n] of Object.entries(scores)) {
    if (!Object.hasOwn(students,id)) return 'Ro‘yxatda mavjud bo‘lmagan o‘quvchi.';
    if (!Number.isInteger(n) || n<0 || n>50) return 'Ball 0 dan 5 gacha, 0.1 qadam bilan bo‘lishi kerak.';
    if (seen.has(n)) return `${formatScore(n)} ball takrorlangan. Har bir ball faqat bir marta qo‘yilishi mumkin.`;
    seen.add(n);
  }
  return '';
}
export function duplicateScores(scores) {
  const counts = new Map();
  for (const n of Object.values(scores)) counts.set(n,(counts.get(n)||0)+1);
  return new Set([...counts].filter(([,c])=>c>1).map(([n])=>n));
}
export function rankStudents(students, ballots) {
  const rows = Object.entries(students).map(([id,name])=>({id,name,sum:0,count:0,rank:null,average:null}));
  const byId = new Map(rows.map(r=>[r.id,r]));
  for (const ballot of Object.values(ballots)) {
    for (const [id,n] of Object.entries(ballot.scores||{})) {
      const r=byId.get(id);
      if(r && Number.isInteger(n) && n>=0 && n<=50){r.sum+=n;r.count++;}
    }
  }
  for(const r of rows) if(r.count) r.average=r.sum/r.count/10;
  rows.sort((a,b)=> {
    if(!a.count || !b.count) return (Number(!!b.count)-Number(!!a.count)) || a.name.localeCompare(b.name,'uz');
    return (b.sum*a.count-a.sum*b.count) || a.name.localeCompare(b.name,'uz');
  });
  let prev;
  rows.forEach((r,i)=>{if(r.count){r.rank=prev && r.sum*prev.count===prev.sum*r.count ? prev.rank : i+1;prev=r;}});
  return rows;
}
