
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../src/context/AuthContext";

export default function TabsLayout() {
  const { user } = useAuth();

  const isFarmer = user?.role === "farmer";
  const isAdmin = user?.role === "admin";
  const isBuyer = user?.role === "buyer";

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#2E7D32",
        tabBarInactiveTintColor: "#888",
      }}
    >
      {/* Home: Buyer, Farmer and Admin */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />

      {/* Category: Buyer only */}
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

      {/* Cart: Buyer only */}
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

      {/* My Products: Farmer only */}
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

      {/* Farmer Orders */}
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

      {/* Buyer My Orders */}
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

      
    </Tabs>
  );
}
