// app/index.tsx
import { ScrollView, StyleSheet, Text, useColorScheme, View } from "react-native";

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: isDark ? "#121212" : "#f9f9f9" },
      ]}
    >
      <Text style={[styles.title, { color: isDark ? "#fff" : "#000" }]}>
        Welcome to Wayside 🌍
      </Text>

      <Text style={[styles.subtitle, { color: isDark ? "#bbb" : "#444" }]}>
        Discover themed walks, hidden history, and local culture.
      </Text>

      {/* Placeholder sections */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📍 Suggested Walks</Text>
        <Text style={styles.cardText}>
          Soon you’ll see personalized walks and tours here.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>📰 Latest Updates</Text>
        <Text style={styles.cardText}>
          News, stories, or highlights about places you follow.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2, // Android shadow
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  cardText: {
    fontSize: 14,
    color: "#555",
  },
});