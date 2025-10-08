import { useRoute } from "@react-navigation/native";
import React from "react";
import { Image, ScrollView, StyleSheet, Text } from "react-native";
import CustomButton from "../components/CustomButton";

const DetailsScreen: React.FC = () => {
  const route = useRoute<any>();
  const { title, description, image } = route.params || {
    title: "Unknown Location",
    description: "No details provided.",
    image: null,
  };

  return (
    <ScrollView style={styles.container}>
      {image && (
        <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />
      )}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>

      <CustomButton
        title="Save to Favorites"
        onPress={() => {
          console.log("Save pressed:", title);
          // TODO: Hook into AsyncStorage or DB later
        }}
      />

      <CustomButton
        title="Get Directions"
        onPress={() => {
          console.log("Directions pressed:", title);
          // TODO: Hook into maps API later
        }}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: "#333",
    marginBottom: 20,
  },
});

export default DetailsScreen;