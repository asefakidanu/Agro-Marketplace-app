
import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function StartScreen() {
  const router = useRouter();

  return (
    <View style={styles.background}>
      <StatusBar barStyle="light-content" />

      {/* Background image */}
      <Image
        source={require("../assets/images/agro-welcome.png")}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      {/* Dark overlay and screen content */}
      <View style={styles.overlay}>
        <View style={styles.content}>
          <Ionicons name="leaf" size={55} color="#A8E6A3" />

          <Text style={styles.title}>Agro-Shop</Text>

          <Text style={styles.subtitle}>
            Connecting Farmers and Buyers
          </Text>
        </View>

        <TouchableOpacity
          style={styles.startButton}
          onPress={() => router.push("/welcome")}
          activeOpacity={0.8}
        >
          <Ionicons name="play" size={18} color="#FFFFFF" />

          <Text style={styles.startButtonText}>START</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: "#333333",
  },

  backgroundImage: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    height: "100%",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.20)",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 130,
    paddingBottom: 70,
    paddingHorizontal: 25,
  },

  content: {
    alignItems: "center",
  },

  title: {
    fontSize: 42,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 1.5,
    marginTop: 12,
    textShadowColor: "#333333",
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 5,
  },

  subtitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: 10,
    textAlign: "center",
  },

  startButton: {
    width: "65%",
    backgroundColor: "#18852F",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    borderRadius: 30,
    paddingVertical: 13,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  startButtonText: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "900",
    letterSpacing: 1.5,
  },
});
