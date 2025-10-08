import { useState } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import MapView, { Marker, Region } from "react-native-maps";

const { width, height } = Dimensions.get("window");

// Default starting region (you can change this)
const INITIAL_REGION: Region = {
  latitude: 37.7749, // San Francisco as placeholder
  longitude: -122.4194,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

export default function CustomMap() {
  const [region, setRegion] = useState<Region>(INITIAL_REGION);

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={region}
        onRegionChangeComplete={setRegion}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        {/* Example marker */}
        <Marker
          coordinate={{ latitude: 37.7749, longitude: -122.4194 }}
          title="Example Marker"
          description="This is just a placeholder marker"
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  map: {
    width: width,
    height: height,
  },
});