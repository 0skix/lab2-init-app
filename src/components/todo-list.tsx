import { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useTasks } from "../../context/TasksContext";

export default function TodoList() {
  const { todos, addTodo, deleteTodo, toggleTodo } = useTasks();

  const [input, setInput] = useState("");

  const handleAddTodo = () => {
    const text = input.trim();
    if (!text) return;

    addTodo(text);
    setInput("");
  };

  const completed = todos.filter((todo) => todo.done).length;
  const isInputEmpty = input.trim().length === 0;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {todos.length > 0 && (
        <View style={styles.statsBar}>
          <Text style={styles.statsText}>
            Ukończono: {completed} / {todos.length}
          </Text>
        </View>
      )}

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>📋</Text>
            <Text style={styles.emptyText}>Brak zadań.</Text>
            <Text style={styles.emptyHint}>
              Dodaj pierwsze zadanie poniżej!
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <Pressable
              style={[styles.checkbox, item.done && styles.checkboxDone]}
              onPress={() => toggleTodo(item.id)}
            >
              {item.done && <Text style={styles.checkmark}>✓</Text>}
            </Pressable>

            <Text style={[styles.todoText, item.done && styles.todoTextDone]}>
              {item.text}
            </Text>

            <Pressable
              style={styles.deleteButton}
              onPress={() => deleteTodo(item.id)}
            >
              <Text style={styles.deleteButtonText}>✕</Text>
            </Pressable>
          </View>
        )}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Dodaj zadanie..."
          value={input}
          onChangeText={setInput}
          onSubmitEditing={handleAddTodo}
          returnKeyType="done"
        />

        <Pressable
          style={[styles.addButton, isInputEmpty && styles.addButtonDisabled]}
          onPress={handleAddTodo}
          disabled={isInputEmpty}
        >
          <Text style={styles.addButtonText}>+</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0EFFF",
  },
  statsBar: {
    backgroundColor: "#6C63FF",
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  statsText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
    opacity: 0.9,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    gap: 10,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 60,
    gap: 8,
  },
  emptyEmoji: {
    fontSize: 48,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#555",
  },
  emptyHint: {
    fontSize: 14,
    color: "#aaa",
  },
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    shadowColor: "#6C63FF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
    gap: 12,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: "#6C63FF",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  checkboxDone: {
    backgroundColor: "#6C63FF",
    borderColor: "#6C63FF",
  },
  checkmark: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  todoText: {
    flex: 1,
    fontSize: 16,
    color: "#222",
  },
  todoTextDone: {
    textDecorationLine: "line-through",
    color: "#aaa",
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#FFE5E5",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  deleteButtonText: {
    color: "#E53935",
    fontWeight: "bold",
    fontSize: 13,
  },
  inputRow: {
    flexDirection: "row",
    padding: 16,
    gap: 10,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#E8E8FF",
  },
  input: {
    flex: 1,
    backgroundColor: "#F0EFFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: "#222",
  },
  addButton: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#6C63FF",
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonDisabled: {
    backgroundColor: "#C5C2FF",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 28,
    lineHeight: 32,
    fontWeight: "300",
  },
});
