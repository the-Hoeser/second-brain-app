import { Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function AnalyticsScreen(){return <SafeAreaView style={s.root}><View style={s.p}><Text style={s.title}>Analytics</Text><Text style={s.body}>Weekly and monthly completion trends, habit consistency, streaks and comparisons will be added here.</Text></View></SafeAreaView>}
const s=StyleSheet.create({root:{flex:1,backgroundColor:"#0B100F"},p:{padding:22},title:{color:"#F1F4F1",fontSize:28,fontWeight:"800"},body:{color:"#96A39C",marginTop:12,lineHeight:22}});
