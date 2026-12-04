import React, { useState } from "react";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";

import TaskInput from "../components/TaskInput";
import TaskItem from "../components/TaskItem";

export default function TaskScreen() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "read react native", done: true },
    { id: 2, title: "read a book", done: false },
  ]);

  // Жаңы тапшырма кошуу
  const addTask = (title) => {
    setTasks((prev) => [
      {
        id: Date.now(),
        title,
        done: false,
      },
      ...prev,
    ]);
  };

  // Бүткөнүн белгилөө
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  };

  // Тапшырманы өчүрүү
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Тапшырманын атын өзгөртүү
  const editTask = (id, newTitle) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task,
      ),
    );
  };

  // Бүткөн тапшырмаларды тазалоо
  const deleteCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.done));
  };

  const doneCount = tasks.filter((task) => task.done).length;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Tasks</Text>

      <Text style={styles.count}>Бүткөн тапшырмалар: {doneCount}</Text>

      <TaskInput onAdd={addTask} />

      {tasks.some((task) => task.done) && (
        <Pressable style={styles.clearButton} onPress={deleteCompleted}>
          <Text style={styles.clearText}>Бүткөндөрдү тазалоо</Text>
        </Pressable>
      )}

      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Азырынча тапшырма жок</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: "#FFFFFF",
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },

  count: {
    fontSize: 16,
    color: "gray",
    marginBottom: 20,
  },

  clearButton: {
    backgroundColor: "#EB5757",
    padding: 13,
    borderRadius: 10,
    marginVertical: 12,
    alignItems: "center",
  },

  clearText: {
    color: "white",
    fontWeight: "bold",
  },

  empty: {
    textAlign: "center",
    marginTop: 30,
    color: "gray",
    fontSize: 16,
  },
});
