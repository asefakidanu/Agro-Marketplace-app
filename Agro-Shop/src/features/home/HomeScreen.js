
import { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

import { useAuth } from "../../context/AuthContext";

import { getHomeData } from "./homeService";
import { getDashboardData } from "./dashboardService";

import HomeBanner from "./HomeBanner";
import SearchBar from "./SearchBar";
import CategorySection from "./CategorySection";
import PopularProducts from "./PopularProducts";
import LatestProducts from "./LatestProducts";

export default function HomeScreen() {
  const { user } = useAuth();

  const [homeData, setHomeData] = useState({
    categories: [],
    popularProducts: [],
    latestProducts: [],
  });

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [error, setError] = useState("");

  const loadHomeData = async () => {
    try {
      setError("");

      const data = await getHomeData();
      setHomeData(data);
    } catch (error) {
      console.log("Home Error:", error.message);
      setError("Unable to load home data.");
    } finally {
      setLoading(false);
    }
  };

  const loadDashboardData = async () => {
    if (
      user?.role !== "farmer" &&
      user?.role !== "buyer" &&
      user?.role !== "admin"
    ) {
      setDashboardLoading(false);
      return;
    }

    try {
      const data = await getDashboardData();
      setDashboardData(data);
    } catch (error) {
      console.log("Dashboard Error:", error.message);
    } finally {
      setDashboardLoading(false);
    }
  };

  useEffect(() => {
    loadHomeData();
  }, []);

  useEffect(() => {
    setDashboardLoading(true);
    setDashboardData(null);
    loadDashboardData();
  }, [user?.role]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2E7D32" />
        <Text>Loading Agro-Shop...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>

        <Text onPress={loadHomeData} style={styles.retry}>
          Try Again
        </Text>
      </View>
    );
  }

  const isFarmer = user?.role === "farmer";
  const isBuyer = user?.role === "buyer";
  const isAdmin = user?.role === "admin";

  // Dashboard statistics
  const statsData = dashboardData?.stats;

  const farmerStats = [
    {
      title: "Total Products",
      value: statsData?.total_products ?? 0,
    },
    {
      title: "Available Products",
      value: statsData?.available_products ?? 0,
    },
    {
      title: "Pending Orders",
      value: statsData?.pending_orders ?? 0,
    },
    {
      title: "Completed Orders",
      value: statsData?.completed_orders ?? 0,
    },
    {
      title: "Total Sales",
      value: `ETB ${Number(statsData?.total_sales ?? 0).toFixed(2)}`,
    },
  ];

  const buyerStats = [
    {
      title: "Total Orders",
      value: statsData?.total_orders ?? 0,
    },
    {
      title: "Pending Orders",
      value: statsData?.pending_orders ?? 0,
    },
    {
      title: "Completed Orders",
      value: statsData?.completed_orders ?? 0,
    },
    {
      title: "Total Paid",
      value: `ETB ${Number(statsData?.total_paid ?? 0).toFixed(2)}`,
    },
    {
      title: "Favorite Products",
      value: statsData?.total_favorites ?? 0,
    },
  ];

  const adminStats = [
    {
      title: "Total Users",
      value: statsData?.total_users ?? 0,
    },
    {
      title: "Total Farmers",
      value: statsData?.total_farmers ?? 0,
    },
    {
      title: "Total Buyers",
      value: statsData?.total_buyers ?? 0,
    },
    {
      title: "Total Products",
      value: statsData?.total_products ?? 0,
    },
    {
      title: "Total Orders",
      value: statsData?.total_orders ?? 0,
    },
    {
      title: "Total Sales",
      value: `ETB ${Number(statsData?.total_sales ?? 0).toFixed(2)}`,
    },
  ];

  const stats = isAdmin
    ? adminStats
    : isFarmer
    ? farmerStats
    : buyerStats;

  // Recent orders
  const recentOrders = dashboardData?.recentOrders ?? [];

  return (
    <ScrollView style={styles.container}>
      <HomeBanner />
       <SearchBar />

      {(isFarmer || isBuyer || isAdmin) && (
        <View style={styles.dashboard}>
          <Text style={styles.dashboardTitle}>
            {isAdmin
              ? "Admin Dashboard"
              : isFarmer
              ? "Farmer Dashboard"
              : "Buyer Dashboard"}
          </Text>

          {dashboardLoading ? (
            <ActivityIndicator
              size="large"
              color="#2E7D32"
              style={styles.dashboardLoader}
            />
          ) : dashboardData ? (
            <>
              {/* Dashboard Statistics */}
              <View style={styles.statsContainer}>
                {stats.map((item, index) => (
                  <View key={index} style={styles.statCard}>
                    <Text style={styles.statValue}>
                      {item.value}
                    </Text>

                    <Text style={styles.statTitle}>
                      {item.title}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Recent Orders */}
              <Text style={styles.sectionTitle}>
                Recent Orders
              </Text>

              {recentOrders.length === 0 ? (
                <Text style={styles.emptyText}>
                  No recent orders.
                </Text>
              ) : (
                recentOrders.map((order) => (
                  <View key={order.id} style={styles.orderCard}>
                    <View style={styles.orderHeader}>
                      <Text style={styles.orderId}>
                        Order #{order.id}
                      </Text>

                      <Text style={styles.orderStatus}>
                        {order.status?.replaceAll("_", " ")}
                      </Text>
                    </View>

                    {isAdmin ? (
                      <>
                        <Text style={styles.orderInfo}>
                          Buyer: {order.buyer_name}
                        </Text>

                        <Text style={styles.orderInfo}>
                          Farmer: {order.farmer_name}
                        </Text>
                      </>
                    ) : (
                      <Text style={styles.orderInfo}>
                        {isFarmer
                          ? `Buyer: ${order.buyer_name}`
                          : `Farmer: ${order.farmer_name}`}
                      </Text>
                    )}

                    <Text style={styles.orderInfo}>
                      Total: ETB{" "}
                      {Number(order.total_amount).toFixed(2)}
                    </Text>
                  </View>
                ))
              )}
            </>
          ) : (
            <Text style={styles.emptyText}>
              Unable to load dashboard information.
            </Text>
          )}
        </View>
      )}

      <CategorySection categories={homeData.categories} />

      <PopularProducts products={homeData.popularProducts} />

      <LatestProducts products={homeData.latestProducts} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
    paddingTop: 45,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  retry: {
    color: "#2E7D32",
    marginTop: 12,
  },

  dashboard: {
    marginTop: 20,
    marginBottom: 20,
  },

  dashboardTitle: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 15,
  },

  dashboardLoader: {
    marginVertical: 25,
  },

  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  statCard: {
    width: "48%",
    backgroundColor: "#F0F7F0",
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#2E7D32",
  },

  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 6,
  },

  statTitle: {
    fontSize: 13,
    color: "#555",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222",
    marginTop: 15,
    marginBottom: 12,
  },

  orderCard: {
    backgroundColor: "#F8F8F8",
    padding: 14,
    borderRadius: 9,
    marginBottom: 10,
  },

  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  orderId: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#222",
  },

  orderStatus: {
    fontSize: 13,
    color: "#2E7D32",
    fontWeight: "bold",
    textTransform: "capitalize",
  },

  orderInfo: {
    fontSize: 14,
    color: "#555",
    marginBottom: 5,
  },

  emptyText: {
    color: "#777",
    marginVertical: 12,
  },
});
