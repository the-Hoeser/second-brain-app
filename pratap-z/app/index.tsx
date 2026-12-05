import { useCallback, useEffect, useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View, Pressable, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import { useSQLiteContext } from "expo-sqlite";
import { todayKey, getTodayHabits, toggleCompletion, HabitWithStatus } from "../src/habits";
import { Link } from "expo-router";

const C = {
  bg: "#0B100F", panel: "rgba(255,255,255,0.065)", border: "rgba(255,255,255,0.10)",
  text: "#F1F4F1", muted: "#96A39C", green: "#9ED5B8", red: "#FF7777", amber: "#E9C98B"
};

export default function TodayScreen() {
  const db = useSQLiteContext();
  const [habits, setHabits] = useState<HabitWithStatus[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const load = useCallback(async () => setHabits(await getTodayHabits(db)), [db]);
  useEffect(() => { load(); }, [load]);
  const done = habits.filter(h => h.completed).length;
  const pct = habits.length ? Math.round(done / habits.length * 100) : 0;
  const sections = useMemo(() => ["Essentials", "Personal Growth", "Lifestyle"], []);
  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  async function onToggle(h: HabitWithStatus) {
    await toggleCompletion(db, h.id, todayKey(), !h.completed);
    await Haptics.selectionAsync();
    await load();
  }

  return (
    <SafeAreaView style={s.safe}>
      <LinearGradient colors={["#18231F", "#0B100F", "#0B100F"]} style={StyleSheet.absoluteFill} />
      <ScrollView contentContainerStyle={s.content} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={C.green} />}>
        <View style={s.top}>
          <View>
            <Text style={s.eyebrow}>PERSONAL OPERATING SYSTEM</Text>
            <Text style={s.brand}>PRATAP <Text style={{color:C.green}}>Z</Text></Text>
          </View>
          <View style={s.datePill}><Text style={s.dateText}>{new Date().toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"})}</Text></View>
        </View>

        <LinearGradient colors={["rgba(158,213,184,0.17)","rgba(255,255,255,0.045)"]} style={s.hero}>
          <Text style={s.muted}>TODAY'S MOMENTUM</Text>
          <View style={s.progressRow}>
            <View>
              <Text style={s.percent}>{pct}<Text style={s.percentSmall}>%</Text></Text>
              <Text style={s.sub}>{done} of {habits.length} habits completed</Text>
            </View>
            <View style={s.ring}><Text style={s.ringText}>{pct}%</Text></View>
          </View>
          <View style={s.track}><View style={[s.fill,{width:`${pct}%`}]} /></View>
          <Text style={s.encourage}>{pct===100 ? "Everything checked. Nice work." : "One small action at a time."}</Text>
        </LinearGradient>

        {sections.map(section => {
          const items = habits.filter(h => h.category === section);
          if (!items.length) return null;
          return <View key={section} style={s.section}>
            <View style={s.sectionHead}><Text style={s.sectionTitle}>{section}</Text><Text style={s.count}>{items.filter(x=>x.completed).length}/{items.length}</Text></View>
            {items.map(h => <Pressable key={h.id} onPress={() => onToggle(h)} style={[s.habit,{borderColor:h.completed? "rgba(158,213,184,0.28)": h.status==="overdue" ? "rgba(255,119,119,0.38)":C.border}]}>
              <View style={[s.check,{backgroundColor:h.completed?C.green:"transparent",borderColor:h.completed?C.green:h.status==="overdue"?C.red:"rgba(255,255,255,0.28)"}]}>
                {h.completed ? <Text style={s.checkMark}>✓</Text> : null}
              </View>
              <View style={{flex:1}}>
                <Text style={[s.habitName,h.completed&&s.completed]}>{h.name}</Text>
                <Text style={[s.habitMeta,{color:h.status==="overdue"&&!h.completed?C.red:C.muted}]}>{h.completed ? `Completed · ${h.completedAt ?? "today"}` : h.status==="overdue" ? `Overdue · ${h.windowLabel}` : h.windowLabel}</Text>
              </View>
              <Text style={{color:h.completed?C.green:h.status==="overdue"?C.red:C.muted,fontSize:18}}>{h.completed?"✓":h.status==="overdue"?"!":"›"}</Text>
            </Pressable>)}
          </View>;
        })}
        <View style={s.nav}>{[["Habits","/habits"],["Calendar","/calendar"],["Analytics","/analytics"],["Settings","/settings"]].map(([label,path])=><Link key={path} href={path as any} style={s.navItem}>{label}</Link>)}</View>
        <Text style={s.footer}>Your data stays on this device.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:C.bg}, content:{padding:20,paddingBottom:44},
  top:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:26},
  eyebrow:{color:C.muted,fontSize:9,letterSpacing:2,fontWeight:"700"},
  brand:{color:C.text,fontSize:29,fontWeight:"800",letterSpacing:1.5,marginTop:5},
  datePill:{borderWidth:1,borderColor:C.border,borderRadius:18,paddingHorizontal:12,paddingVertical:9,backgroundColor:C.panel},
  dateText:{color:C.muted,fontSize:11,fontWeight:"600"},
  hero:{borderRadius:28,borderWidth:1,borderColor:"rgba(158,213,184,0.20)",padding:20,marginBottom:28,overflow:"hidden"},
  muted:{color:C.muted,fontSize:10,letterSpacing:1.6,fontWeight:"700"},
  progressRow:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:12},
  percent:{fontSize:54,color:C.text,fontWeight:"700",letterSpacing:-2},
  percentSmall:{fontSize:24,color:C.green},
  sub:{color:C.muted,fontSize:12,marginTop:1},
  ring:{height:68,width:68,borderRadius:34,borderWidth:5,borderColor:C.green,alignItems:"center",justifyContent:"center"},
  ringText:{color:C.green,fontWeight:"700",fontSize:13},
  track:{height:5,backgroundColor:"rgba(255,255,255,0.10)",borderRadius:6,marginTop:18,overflow:"hidden"},
  fill:{height:5,backgroundColor:C.green,borderRadius:6},
  encourage:{color:"#C8D5CE",fontSize:12,marginTop:13},
  section:{marginBottom:24},
  sectionHead:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:11},
  sectionTitle:{color:C.text,fontSize:17,fontWeight:"700"},
  count:{color:C.muted,fontSize:12},
  habit:{minHeight:67,backgroundColor:C.panel,borderWidth:1,borderRadius:18,paddingHorizontal:14,paddingVertical:11,marginBottom:9,flexDirection:"row",alignItems:"center",gap:12},
  check:{height:24,width:24,borderRadius:9,borderWidth:1.5,alignItems:"center",justifyContent:"center"},
  checkMark:{color:"#102018",fontWeight:"900",fontSize:15},
  habitName:{color:C.text,fontSize:14,fontWeight:"600"},
  completed:{color:"#A6B8AE",textDecorationLine:"line-through"},
  habitMeta:{fontSize:10,marginTop:5},
  nav:{flexDirection:"row",flexWrap:"wrap",gap:8,marginTop:8}, navItem:{color:C.green,borderColor:C.border,borderWidth:1,borderRadius:14,paddingHorizontal:13,paddingVertical:11,overflow:"hidden"}, footer:{textAlign:"center",color:"#66756D",fontSize:10,marginTop:10}
});
