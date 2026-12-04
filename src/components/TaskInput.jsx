import React, { useState } from "react";
import { Text, View, StyleSheet, TextInput, Pressable } from "react-native";

export default function TaskInput({ onAdd }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    const title = text.trim();

    if (!title) return;

    onAdd(title);
    setText("");
  };

  return (
    <View style={styles.row}>
      <TextInput
        style={styles.input}
        placeholder="New task"
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleAdd}
        returnKeyType="done"
      />

      <Pressable style={styles.button} onPress={handleAdd}>
        <Text style={styles.buttonText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 15,
  },
  input: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "gray",
  },
  button: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#2f80ed",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 26,
    lineHeight: 28,
  },
});
