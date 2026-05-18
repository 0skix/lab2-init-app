import { View, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import TodoList from "../components/todo-list";
import BottomTabBar from "../components/bottom-tab-bar";

export default function TodoScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Lista zadań" }} />
      <TodoList />
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0EFFF",
  },
});
