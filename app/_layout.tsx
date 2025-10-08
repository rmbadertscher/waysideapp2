// app/_layout.tsx
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router/tabs";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

/**
 * Root layout: wraps the entire app.
 * - Provides safe area handling
 * - Provides gesture support
 * - Provides global theming
 * - Sets up bottom tabs navigation
 */
export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
        <Tabs
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: colorScheme === "dark" ? "#fff" : "#000",
            tabBarInactiveTintColor: "gray",
            tabBarStyle: {
              backgroundColor: colorScheme === "dark" ? "#111" : "#fff",
              borderTopWidth: 0.5,
              borderTopColor: "rgba(0,0,0,0.1)",
            },
            tabBarIcon: ({ color, size }) => {
              let iconName: keyof typeof Ionicons.glyphMap;

              switch (route.name) {
                case "index":
                  iconName = "home";
                  break;
                case "explore":
                  iconName = "search";
                  break;
                case "map":
                  iconName = "map";
                  break;
                default:
                  iconName = "ellipse";
                  break;
              }
              return <Ionicons name={iconName} size={size} color={color} />;
            },
          })}
        >
          <Tabs.Screen
            name="index"
            options={{ title: "Home" }}
          />
          <Tabs.Screen
            name="explore"
            options={{ title: "Explore" }}
          />
          <Tabs.Screen
            name="map"
            options={{ title: "Map" }}
          />
        </Tabs>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}