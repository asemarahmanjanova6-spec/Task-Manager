import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  const saveTask = () => {
    const title = newTitle.trim();

    if (!title) return;

    onEdit(task.id, title);
    setIsEditing(false);
  };

  return (
    <View style={styles.row}>
      {isEditing ? (
        <>
          <TextInput
            style={styles.input}
            value={newTitle}
            onChangeText={setNewTitle}
            autoFocus
          />

          <Pressable onPress={saveTask}>
            <Text style={styles.save}>Сактоо</Text>
          </Pressable>

          <Pressable
            onPress={() => {
              setNewTitle(task.title);
              setIsEditing(false);
            }}
          >
            <Text style={styles.cancel}>Жокко чыгаруу</Text>
          </Pressable>
        </>
      ) : (
        <>
          <Pressable
            style={styles.left}
            onPress={() => onToggle(task.id)}
            onLongPress={() => setIsEditing(true)}
            delayLongPress={500}
          >
            <Text style={styles.check}>{task.done ? "✓" : "○"}</Text>

            <Text style={[styles.title, task.done && styles.completed]}>
              {task.title}
            </Text>
          </Pressable>

          <Pressable onPress={() => onDelete(task.id)}>
            <Text style={styles.delete}>Өчүрүү</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    marginVertical: 5,
    backgroundColor: "#F1F4F9",
    borderRadius: 10,
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  check: {
    fontSize: 22,
    marginRight: 12,
    color: "#2F80ED",
  },

  title: {
    fontSize: 16,
    color: "#222",
  },

  completed: {
    textDecorationLine: "line-through",
    color: "gray",
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#2F80ED",
    borderRadius: 8,
    padding: 8,
    marginRight: 8,
  },

  save: {
    color: "green",
    fontWeight: "bold",
    marginHorizontal: 5,
  },

  cancel: {
    color: "gray",
    fontSize: 12,
  },

  delete: {
    color: "red",
    marginLeft: 10,
  },
});
