


import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
} from "react-native";

export default function HomeBanner() {
  return (
    <View style={styles.banner}>
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1604337214275-86010944959d?auto=format&fit=crop&w=1200&q=80",
        }}
        style={styles.bannerImage}
        resizeMode="cover"
      />

      <View style={styles.overlay}>
        <Text style={styles.bannerTitle}>
          Fresh from local farms
        </Text>

        <Text style={styles.bannerText}>
          Discover fresh agricultural products
          at affordable prices.
        </Text>

        <View style={styles.bannerButton}>
          <Text style={styles.buttonText}>Shop Now</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: 175,
    borderRadius: 15,
    overflow: "hidden",
    justifyContent: "flex-end",
    marginBottom: 20,
  },

  bannerImage: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },

  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 18,
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "bold",
  },

  bannerText: {
    color: "#FFFFFF",
    fontSize: 13,
    marginTop: 6,
  },

  bannerButton: {
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 12,
  },

  buttonText: {
    color: "#2E7D32",
    fontWeight: "bold",
    fontSize: 12,
  },
});
