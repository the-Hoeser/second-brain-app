import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { StatusBar } from "expo-status-bar";
import { initializeDatabase } from "../src/db";

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="pratap-z.db" onInit={initializeDatabase}>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, animation: "fade" }} />
    </SQLiteProvider>
  );
}
