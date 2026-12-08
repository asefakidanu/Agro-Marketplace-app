
import { Platform, View } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { NavigationBar } from "expo-navigation-bar";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { AuthProvider } from "../src/context/AuthContext";

function SystemBarBackgrounds() {
  const insets = useSafeAreaInsets();

  if (Platform.OS !== "android") {
    return null;
  }

  return (
    <>
      {/* Blue background behind the phone status bar */}
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: insets.top,
          backgroundColor: "#1976D2",
          zIndex: 100,
        }}
      />

      {/* Green background behind phone navigation buttons */}
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: insets.bottom,
          backgroundColor: "#2E7D32",
          zIndex: 100,
        }}
      />
    </>
  );
}

function AppLayout() {
  return (
    <>
      <StatusBar style="light" />
      {Platform.OS === "android" && <NavigationBar style="light" />}

      <Stack
        screenOptions={{
          headerShown: true,

          // White header background
          headerStyle: {
            backgroundColor: "#FFFFFF",
          },

          // Back arrow color
          headerTintColor: "#2E7D32",

          // Hide title and URL
          headerTitle: "",
          headerBackTitle: "",

          // Remove header shadow
          headerShadowVisible: false,
        }}
      >
        {/* Main tabs: no Stack header */}
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />

        {/* Account screen */}
        <Stack.Screen name="account" />
      </Stack>

      <SystemBarBackgrounds />
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AppLayout />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
