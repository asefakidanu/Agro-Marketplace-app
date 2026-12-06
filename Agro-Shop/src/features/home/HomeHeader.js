
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router, usePathname } from "expo-router";

import { useAuth } from "../../context/AuthContext";
import { getNotifications } from "../notifications/notificationService";

export default function HomeHeader() {
  const [unreadCount, setUnreadCount] = useState(0);

  const { user } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    let isActive = true;

    const loadUnreadCount = async () => {
      // Don't load notifications after logout
      if (!user) {
        setUnreadCount(0);
        return;
      }

      try {
        const notifications = await getNotifications();

        const unread = notifications.filter(
          (item) => !item.is_read
        ).length;

        if (isActive) {
          setUnreadCount(unread);
        }
      } catch (error) {
        if (isActive) {
          setUnreadCount(0);
        }

        console.log(
          "Failed to load notification count:",
          error.response?.data || error.message
        );
      }
    };

    loadUnreadCount();

    return () => {
      isActive = false;
    };
  }, [pathname, user?.id]);

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.logo}>Agro-Shop</Text>

        <Text style={styles.subtitle}>
          Fresh products, directly from farmers
        </Text>
      </View>

      <View style={styles.headerActions}>
        {/* Notifications */}
        <Pressable
          onPress={() => router.push("/notifications")}
          style={styles.headerButton}
        >
          <Ionicons
            name="notifications-outline"
            size={27}
            color="#2E7D32"
          />

          {user && unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {unreadCount > 99 ? "99+" : unreadCount}
              </Text>
            </View>
          )}
        </Pressable>

        {/* Account */}
        <Pressable
          onPress={() => router.push("/account")}
          style={styles.headerButton}
        >
          <Ionicons
            name="person-circle-outline"
            size={30}
            color="#2E7D32"
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 45,
    paddingBottom: 15,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  logo: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#2E7D32",
  },

  subtitle: {
    color: "#777",
    fontSize: 12,
    marginTop: 4,
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  headerButton: {
    padding: 8,
    position: "relative",
  },

  badge: {
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: "#E53935",
    minWidth: 19,
    height: 19,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },

  badgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "bold",
  },
});
