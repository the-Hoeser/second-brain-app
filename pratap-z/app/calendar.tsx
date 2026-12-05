import { Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function CalendarScreen(){return <SafeAreaView style={s.root}><View style={s.p}><Text style={s.title}>Calendar</Text><Text style={s.body}>Daily history and completion heatmap are next in the build sequence.</Text></View></SafeAreaView>}
const s=StyleSheet.create({root:{flex:1,backgroundColor:"#0B100F"},p:{padding:22},title:{color:"#F1F4F1",fontSize:28,fontWeight:"800"},body:{color:"#96A39C",marginTop:12,lineHeight:22}});
