import { View, Text, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import BottomTabBar from "../components/bottom-tab-bar";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "O aplikacji" }} />

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.emoji}>🔄</Text>
          <Text style={styles.title}>Drugi widok</Text>
          <Text style={styles.description}>
            Wróć na zakładkę "Lista zadań" i sprawdź, czy dodane zadania nadal
            istnieją.
          </Text>
          <View style={styles.divider} />
          <Text style={styles.hint}>
            Bez użycia kontekstu stan komponentu resetuje się przy każdym
            montowaniu ekranu.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Zadanie dla studenta</Text>
          <Text style={styles.infoText}>
            Dodaj React Context, aby dane przeżyły przełączanie między
            zakładkami.
          </Text>
        </View>
      </View>

      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0EFFF",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    gap: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 28,
    alignItems: "center",
    gap: 12,
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  emoji: {
    fontSize: 52,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
  },
  description: {
    fontSize: 15,
    color: "#555",
    textAlign: "center",
    lineHeight: 22,
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "#F0EFFF",
    marginVertical: 4,
  },
  hint: {
    fontSize: 13,
    color: "#999",
    textAlign: "center",
    lineHeight: 19,
    fontStyle: "italic",
  },
  infoCard: {
    backgroundColor: "#6C63FF",
    borderRadius: 16,
    padding: 20,
    gap: 8,
  },
  infoTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  infoText: {
    color: "#E8E8FF",
    fontSize: 14,
    lineHeight: 20,
  },
});
