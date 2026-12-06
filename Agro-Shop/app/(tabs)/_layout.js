
import { View, StyleSheet } from "react-native";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../src/context/AuthContext";
import HomeHeader from "../../src/features/home/HomeHeader";

export default function TabsLayout() {
  const { user } = useAuth();

  const isFarmer = user?.role === "farmer";
  const isAdmin = user?.role === "admin";
  const isBuyer = user?.role === "buyer";

  return (
    <View style={styles.container}>
      {/* Shared fixed header */}
      <HomeHeader />

      {/* Bottom tab navigation */}
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#2E7D32",
          tabBarInactiveTintColor: "#888",
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="category"
          options={{
            title: "Categories",
            href: isBuyer ? undefined : null,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="grid-outline" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="cart"
          options={{
            title: "Cart",
            href: isBuyer ? undefined : null,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="cart-outline" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="my-products"
          options={{
            title: "My Products",
            href: isFarmer ? undefined : null,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="cube-outline" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="orders"
          options={{
            title: "Orders",
            href: isFarmer ? undefined : null,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="receipt-outline" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="my-orders"
          options={{
            title: "My Orders",
            href: isBuyer ? undefined : null,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="receipt-outline" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="users"
          options={{
            title: "Users",
            href: isAdmin ? undefined : null,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="people-outline" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="admin-products"
          options={{
            title: "Products",
            href: isAdmin ? undefined : null,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="cube-outline" color={color} size={size} />
            ),
          }}
        />

        <Tabs.Screen
          name="admin-orders"
          options={{
            title: "Orders",
            href: isAdmin ? undefined : null,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="receipt-outline" color={color} size={size} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
