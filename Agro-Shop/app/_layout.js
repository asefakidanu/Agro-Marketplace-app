
import { Platform, View, Pressable } from "react-native";
import { Stack, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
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

      {Platform.OS === "android" && (
        <NavigationBar style="light" />
      )}

      <Stack
        screenOptions={{
          headerShown: true,

          // White header background for other screens
          headerStyle: {
            backgroundColor: "#FFFFFF",
          },

          // Back arrow color
          headerTintColor: "#2E7D32",

          // Hide title
          headerTitle: "",
          headerBackTitle: "",

          // Remove header shadow
          headerShadowVisible: false,
        }}
      >
        {/* Start page: hide header and back arrow */}
        <Stack.Screen
          name="start"
          options={{
            headerShown: false,
          }}
        />

        {/* Welcome screen: transparent header with back arrow */}
        <Stack.Screen
          name="welcome"
          options={{
            headerShown: true,
            title: "",
            headerBackTitle: "",
            headerTransparent: true,

            headerStyle: {
              backgroundColor: "transparent",
            },

            headerShadowVisible: false,

            headerLeft: () => (
              <Pressable
                onPress={() => router.replace("/start")}
                style={{ paddingHorizontal: 10 }}
              >
                <Ionicons
                  name="arrow-back"
                  size={25}
                  color="#2E7D32"
                />
              </Pressable>
            ),
          }}
        />

        {/* Main tabs: hide Stack header */}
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
