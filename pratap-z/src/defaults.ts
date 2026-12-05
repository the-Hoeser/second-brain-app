export type HabitSeed = {id:string;name:string;category:string;startMinute:number;endMinute:number};
export const DEFAULT_HABITS: HabitSeed[] = [
  {id:"brush-am",name:"Brush teeth · Morning",category:"Essentials",startMinute:360,endMinute:480},
  {id:"bath",name:"Bath",category:"Essentials",startMinute:390,endMinute:600},
  {id:"breakfast",name:"Breakfast",category:"Essentials",startMinute:420,endMinute:600},
  {id:"lunch",name:"Lunch",category:"Essentials",startMinute:720,endMinute:870},
  {id:"dinner",name:"Dinner",category:"Essentials",startMinute:1110,endMinute:1260},
  {id:"exercise",name:"Exercise",category:"Essentials",startMinute:1020,endMinute:1200},
  {id:"water",name:"Drink water",category:"Essentials",startMinute:480,endMinute:1320},
  {id:"brush-pm",name:"Brush teeth · Night",category:"Essentials",startMinute:1200,endMinute:1380},
  {id:"coding",name:"Coding / DSA",category:"Personal Growth",startMinute:600,endMinute:1320},
  {id:"study",name:"Study",category:"Personal Growth",startMinute:600,endMinute:1320},
  {id:"reading",name:"Read",category:"Personal Growth",startMinute:1200,endMinute:1380},
  {id:"projects",name:"Project work",category:"Personal Growth",startMinute:720,endMinute:1320},
  {id:"wake",name:"Wake up",category:"Lifestyle",startMinute:360,endMinute:540},
  {id:"journal",name:"Journal",category:"Lifestyle",startMinute:1260,endMinute:1430},
  {id:"room",name:"Tidy room",category:"Lifestyle",startMinute:480,endMinute:720},
  {id:"sleep",name:"Sleep",category:"Lifestyle",startMinute:1260,endMinute:1439}
];
