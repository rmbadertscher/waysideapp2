import { useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);

  // Mock dataset — eventually this will be connected to your backend / APIs
  const allRoutes = [
    { id: "1", title: "Historic Downtown Walk", distance: "2.5 mi" },
    { id: "2", title: "Riverfront Trail", distance: "4.1 mi" },
    { id: "3", title: "University District Tour", distance: "3.0 mi" },
    { id: "4", title: "Cultural Landmarks Loop", distance: "2.2 mi" },
  ];

  const handleSearch = (text: string) => {
    setQuery(text);
    if (text.length > 0) {
      const filtered = allRoutes.filter((route) =>
        route.title.toLowerCase().includes(text.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Search Routes</Text>

      <TextInput
        style={styles.input}
        placeholder="Search for walks, tours, or trails..."
        value={query}
        onChangeText={handleSearch}
      />

      {results.length === 0 && query.length > 0 ? (
        <Text style={styles.noResults}>No routes found.</Text>
      ) : (
        <FlatList
          data={results}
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
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  noResults: {
    fontSize: 16,
    color: "#999",
    marginTop: 20,
    textAlign: "center",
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