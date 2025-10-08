import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SavedScreen() {
  // Mock data for now
  const savedRoutes = [
    { id: "1", title: "Downtown History Walk", distance: "2.5 mi" },
    { id: "2", title: "Nature Trail Loop", distance: "3.2 mi" },
    { id: "3", title: "Jazz & Culture Tour", distance: "1.8 mi" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Saved Routes</Text>

      {savedRoutes.length === 0 ? (
        <Text style={styles.emptyText}>You haven’t saved any routes yet.</Text>
      ) : (
        <FlatList
          data={savedRoutes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.details}>{item.distance}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginTop: 40,
  },
  card: {
    padding: 15,
    backgroundColor: "#f4f4f4",
    borderRadius: 8,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  details: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
});