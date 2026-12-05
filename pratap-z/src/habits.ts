import type { SQLiteDatabase } from "expo-sqlite";

export type HabitWithStatus = {
  id:string; name:string; category:string; start_minute:number; end_minute:number;
  completed:boolean; completedAt?:string; status:"upcoming"|"due"|"overdue"|"done";
  windowLabel:string;
};
export const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
};
const fmt = (n:number) => {
  const h=Math.floor(n/60),m=n%60;
  return new Date(2000,0,1,h,m).toLocaleTimeString("en-IN",{hour:"numeric",minute:"2-digit"});
};
export async function getTodayHabits(db:SQLiteDatabase):Promise<HabitWithStatus[]> {
  const rows = await db.getAllAsync<any>(`
    SELECT h.*, c.completed_at FROM habits h
    LEFT JOIN completions c ON c.habit_id=h.id AND c.day_key=?
    WHERE h.active=1 ORDER BY h.start_minute ASC
  `,todayKey());
  const now=new Date().getHours()*60+new Date().getMinutes();
  return rows.map(r=>{
    const completed=!!r.completed_at;
    const status:HabitWithStatus["status"]=completed?"done":now>r.end_minute?"overdue":now>=r.start_minute?"due":"upcoming";
    return {...r,completed,completedAt:r.completed_at?new Date(r.completed_at).toLocaleTimeString("en-IN",{hour:"numeric",minute:"2-digit"}):undefined,status,windowLabel:`${fmt(r.start_minute)} – ${fmt(r.end_minute)}`};
  });
}
export async function toggleCompletion(db:SQLiteDatabase,habitId:string,day:string,complete:boolean){
  if(complete) await db.runAsync("INSERT OR REPLACE INTO completions (id,habit_id,day_key,completed_at) VALUES (?,?,?,?)",`${habitId}-${day}`,habitId,day,new Date().toISOString());
  else await db.runAsync("DELETE FROM completions WHERE habit_id=? AND day_key=?",habitId,day);
}
