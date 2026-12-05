import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { StatusBar } from "expo-status-bar";
import { initializeDatabase } from "../src/db";
import { useEffect } from "react";
import { configureNotifications, scheduleDailyCheckIn } from "../src/reminders";

function AppBootstrap(){useEffect(()=>{configureNotifications().then(()=>scheduleDailyCheckIn()).catch(()=>{});},[]);return null}
export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="pratap-z.db" onInit={initializeDatabase}>
      <StatusBar style="light" />
      <AppBootstrap />
      <Stack screenOptions={{ headerShown: false, animation: "fade" }} />
    </SQLiteProvider>
  );
}
