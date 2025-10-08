import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState<string[]>([]);

  // Load favorites on mount
  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const stored = await AsyncStorage.getItem("favorites");
        if (stored) setFavorites(JSON.parse(stored));
      } catch (err) {
        console.error("Error loading favorites", err);
      }
    };
    loadFavorites();
  }, []);

  // Remove a favorite
  const removeFavorite = (item: string) => {
    Alert.alert("Remove Favorite", `Are you sure you want to remove "${item}"?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: async () => {
          const updated = favorites.filter((fav) => fav !== item);
          setFavorites(updated);
          await AsyncStorage.setItem("favorites", JSON.stringify(updated));
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: string }) => (
    <View style={styles.itemRow}>
      <Text style={styles.itemText}>{item}</Text>
      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => removeFavorite(item)}
      >
        <Text style={styles.removeButtonText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Favorites</Text>
      {favorites.length === 0 ? (
        <Text style={styles.emptyText}>
          You haven’t added any favorites yet.
        </Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    backgroundColor: "#f4f4f4",
  },
  itemText: {
    fontSize: 16,
  },
  removeButton: {
    backgroundColor: "#dc3545",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  removeButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  emptyText: {
    textAlign: "center",
    color: "#666",
    marginTop: 50,
    fontSize: 16,
  },
});