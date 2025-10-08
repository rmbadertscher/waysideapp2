import { GestureResponderEvent, StyleSheet, Text, TouchableOpacity } from "react-native";

interface ButtonProps {
  label: string;
  onPress: (event: GestureResponderEvent) => void;
  type?: "primary" | "secondary";
}

export default function Button({ label, onPress, type = "primary" }: ButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, type === "secondary" && styles.secondary]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text
        style={[
          styles.text,
          type === "secondary" && { color: "#333" },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 8,
  },
  secondary: {
    backgroundColor: "#f0f0f0",
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});