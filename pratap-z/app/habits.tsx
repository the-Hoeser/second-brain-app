import { useEffect, useState } from "react";
import { ScrollView, Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSQLiteContext } from "expo-sqlite";
import { getTodayHabits } from "../src/habits";
export default function HabitsScreen(){
  const db=useSQLiteContext(); const [rows,setRows]=useState<any[]>([]);
  useEffect(()=>{getTodayHabits(db).then(setRows)},[db]);
  return <SafeAreaView style={s.safe}><ScrollView contentContainerStyle={s.p}>
    <Text style={s.title}>Your routine</Text><Text style={s.sub}>Starter habits and their default time windows</Text>
    {rows.map(h=><View key={h.id} style={s.row}><View style={{flex:1}}><Text style={s.name}>{h.name}</Text><Text style={s.meta}>{h.category}</Text></View><Text style={s.time}>{h.windowLabel}</Text></View>)}
  </ScrollView></SafeAreaView>
}
const s=StyleSheet.create({safe:{flex:1,backgroundColor:"#0B100F"},p:{padding:20},title:{color:"#F1F4F1",fontSize:28,fontWeight:"800"},sub:{color:"#96A39C",marginTop:6,marginBottom:24},row:{padding:16,borderRadius:16,backgroundColor:"rgba(255,255,255,.06)",marginBottom:9,flexDirection:"row",alignItems:"center"},name:{color:"#F1F4F1",fontWeight:"600"},meta:{color:"#96A39C",fontSize:11,marginTop:4},time:{color:"#9ED5B8",fontSize:11}});
