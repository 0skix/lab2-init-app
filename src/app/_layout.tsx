import { Stack } from "expo-router";
import { StyleSheet, View } from "react-native";
import BottomTabBar from "../components/bottom-tab-bar";

export default function RootLayout() {
  return (
    <View style={styles.container}>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#6C63FF" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
          headerBackVisible: false,
          animation: "none",
        }}
      />
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
