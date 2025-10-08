import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function ExploreScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Explore</Text>
      <Text style={styles.paragraph}>
        This is your Explore screen. You can use it to showcase maps, lists of
        walking tours, or categories of routes. Later on, we’ll connect this to
        dynamic data (like Google Places or custom routes).
      </Text>
      <Text style={styles.subheader}>Suggested Tours</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Downtown Walking Tour</Text>
        <Text style={styles.cardSubtitle}>2.5 miles · 1.5 hours</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Historic Landmarks</Text>
        <Text style={styles.cardSubtitle}>3.2 miles · 2 hours</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Nature & Parks</Text>
        <Text style={styles.cardSubtitle}>5.0 miles · 3 hours</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  paragraph: {
    fontSize: 16,
    color: "#444",
    marginBottom: 20,
  },
  subheader: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 15,
  },
  card: {
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: "#f5f5f5",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#666",
  },
});