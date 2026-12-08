
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.background}>
      <StatusBar barStyle="light-content" />

      <Image
        source={require("../assets/images/farm-background.jpg")}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      <View style={styles.overlay}>
        <View style={styles.content}>
          <Text style={styles.title}>Agro-Shop</Text>

          <Text style={styles.welcomeText}>
            Welcome to Agro-Shop
          </Text>

          <View style={styles.benefits}>
            <View style={styles.benefitItem}>
              <Ionicons
                name="leaf-outline"
                size={27}
                color="#A8E6A3"
              />
              <Text style={[styles.benefitText, { color: "#A8E6A3" }]}>
                Support Farmers
              </Text>
            </View>

            <View style={styles.benefitItem}>
              <Ionicons
                name="basket-outline"
                size={27}
                color="#FFE0A3"
              />
              <Text style={[styles.benefitText, { color: "#FFE0A3" }]}>
                Buy Fresh Products
              </Text>
            </View>

            <View style={styles.benefitItem}>
              <Ionicons
                name="people-outline"
                size={27}
                color="#87CEEB"
              />
              <Text style={[styles.benefitText, { color: "#87CEEB" }]}>
                Grow Together
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push("/(auth)/login")}
          >
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.registerButton}
            onPress={() => router.push("/(auth)/register")}
          >
            <Text style={styles.registerButtonText}>
              Create Account
            </Text>
          </TouchableOpacity>
        </View>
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
    width: "100%",
    height: "100%",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: 100,
    paddingBottom: 60,
  },

  content: {
    alignItems: "center",
  },

  title: {
    fontSize: 44,
    fontWeight: "900",
    color: "#FFFFFF",
    textAlign: "center",
    letterSpacing: 1.5,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 2, height: 3 },
    textShadowRadius: 5,
  },

  welcomeText: {
    fontSize: 23,
    fontWeight: "700",
    color: "#FFD166",
    textAlign: "center",
    marginTop: 12,
    letterSpacing: 0.5,
  },

  benefits: {
    marginTop: 35,
    alignItems: "flex-start",
    gap: 20,
  },

  benefitItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  benefitText: {
    fontSize: 19,
    fontWeight: "700",
    letterSpacing: 0.4,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 3,
  },

  buttons: {
    width: "100%",
    gap: 15,
  },

  loginButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#A8E6A3",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  loginButtonText: {
    color: "#A8E6A3",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 1,
  },

  registerButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#FFD166",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  registerButtonText: {
    color: "#FFD166",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
});
