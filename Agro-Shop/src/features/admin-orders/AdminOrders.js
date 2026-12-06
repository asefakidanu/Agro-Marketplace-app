
import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
  Modal,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useFocusEffect } from "expo-router";

import {
  getAllOrders,
  getOrderDetails,
} from "./adminOrderService";

const statuses = [
  "all",
  "pending",
  "accepted",
  "rejected",
  "processing",
  "ready_for_delivery",
  "completed",
  "cancelled",
];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderDetails, setOrderDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await getAllOrders();
      setOrders(data);
    } catch (error) {
      console.log("Failed to load orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, [])
  );

  const openOrderDetails = async (order) => {
    try {
      setSelectedOrder(order);
      setOrderDetails(null);
      setDetailsLoading(true);

      const data = await getOrderDetails(order.id);
      setOrderDetails(data);
    } catch (error) {
      console.log("Failed to load order details:", error);
    } finally {
      setDetailsLoading(false);
    }
  };

  const formatStatus = (status) => {
    return status.replaceAll("_", " ");
  };

  const filteredOrders =
    selectedStatus === "all"
      ? orders
      : orders.filter((order) => order.status === selectedStatus);

  const renderOrder = ({ item }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Order #{item.id}</Text>

        <Text style={styles.status}>
          {formatStatus(item.status)}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.detailsButton}
        onPress={() => openOrderDetails(item)}
      >
        <Text style={styles.detailsButtonText}>
          View Details
        </Text>
      </TouchableOpacity>

      <Text style={styles.info}>
        Buyer: {item.buyer_name}
      </Text>

      <Text style={styles.info}>
        Farmer: {item.farmer_name}
      </Text>

      <Text style={styles.info}>
        Total: ETB {Number(item.total_amount).toFixed(2)}
      </Text>

      <Text style={styles.info}>
        Method: {item.fulfillment_method}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>All Orders</Text>

      {/* Fixed filter buttons */}
      <View style={styles.filterHeader}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContainer}
        >
          {statuses.map((status) => (
            <TouchableOpacity
              key={status}
              style={[
                styles.filterButton,
                selectedStatus === status && styles.activeFilter,
              ]}
              onPress={() => setSelectedStatus(status)}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedStatus === status && styles.activeFilterText,
                ]}
              >
                {formatStatus(status)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Scrollable order list */}
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#2E7D32"
          style={styles.loader}
        />
      ) : (
        <FlatList
          data={filteredOrders}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderOrder}
          style={styles.orderList}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No orders found.
            </Text>
          }
        />
      )}

      {/* Order details modal */}
      <Modal
        visible={!!selectedOrder}
        animationType="slide"
        transparent
        onRequestClose={() => {
          setSelectedOrder(null);
          setOrderDetails(null);
        }}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Order Details
            </Text>

            {detailsLoading ? (
              <ActivityIndicator
                size="large"
                color="#2E7D32"
              />
            ) : orderDetails ? (
              <ScrollView>
                <Text style={styles.detailText}>
                  Order ID: #{orderDetails.order.id}
                </Text>

                <Text style={styles.detailText}>
                  Buyer: {orderDetails.order.buyer_name || selectedOrder.buyer_name}
                </Text>

                <Text style={styles.detailText}>
                  Farmer: {orderDetails.order.farmer_name || selectedOrder.farmer_name}
                </Text>

                <Text style={styles.detailText}>
                  Status: {formatStatus(orderDetails.order.status)}
                </Text>

                <Text style={styles.detailText}>
                  Fulfillment: {orderDetails.order.fulfillment_method}
                </Text>

                <Text style={styles.detailText}>
                  Total: ETB {Number(orderDetails.order.total_amount).toFixed(2)}
                </Text>

                {orderDetails.order.notes ? (
                  <Text style={styles.detailText}>
                    Notes: {orderDetails.order.notes}
                  </Text>
                ) : null}

                <Text style={styles.sectionTitle}>
                  Ordered Products
                </Text>

                {orderDetails.items.map((item) => (
                  <View key={item.id} style={styles.itemCard}>
                    <Text style={styles.itemName}>
                      {item.product_name}
                    </Text>

                    <Text style={styles.itemText}>
                      Quantity: {item.quantity}
                    </Text>

                    <Text style={styles.itemText}>
                      Unit price: ETB {Number(item.unit_price).toFixed(2)}
                    </Text>

                    <Text style={styles.itemText}>
                      Subtotal: ETB {Number(item.subtotal).toFixed(2)}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            ) : (
              <Text style={styles.emptyText}>
                Could not load order details.
              </Text>
            )}

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => {
                setSelectedOrder(null);
                setOrderDetails(null);
              }}
            >
              <Text style={styles.closeButtonText}>
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7F5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
    margin: 16,
  },
  filterHeader: {
    backgroundColor: "#F5F7F5",
    paddingVertical: 8,
  },
  filterContainer: {
    paddingHorizontal: 12,
    alignItems: "center",
  },
  filterButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: "#E5E5E5",
    borderRadius: 20,
    marginRight: 8,
  },
  activeFilter: {
    backgroundColor: "#2E7D32",
  },
  filterText: {
    color: "#333",
    textTransform: "capitalize",
  },
  activeFilterText: {
    color: "#FFF",
  },
  orderList: {
    flex: 1,
  },
  list: {
    padding: 12,
    paddingBottom: 30,
    flexGrow: 1,
  },
  orderCard: {
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222",
  },
  status: {
    color: "#2E7D32",
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  detailsButton: {
    backgroundColor: "#2E7D32",
    padding: 11,
    borderRadius: 7,
    alignItems: "center",
    marginBottom: 12,
  },
  detailsButtonText: {
    color: "#FFF",
    fontWeight: "bold",
  },
  info: {
    fontSize: 14,
    color: "#555",
    marginBottom: 6,
  },
  loader: {
    marginTop: 40,
  },
  emptyText: {
    textAlign: "center",
    color: "#777",
    marginTop: 30,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 16,
  },
  modalContent: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 20,
    maxHeight: "85%",
  },
  modalTitle: {
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 18,
    color: "#222",
  },
  detailText: {
    fontSize: 14,
    color: "#444",
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 10,
  },
  itemCard: {
    backgroundColor: "#F5F7F5",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  itemName: {
    fontWeight: "bold",
    fontSize: 15,
    marginBottom: 6,
  },
  itemText: {
    color: "#555",
    marginBottom: 4,
  },
  closeButton: {
    backgroundColor: "#555",
    padding: 12,
    borderRadius: 7,
    alignItems: "center",
    marginTop: 15,
  },
  closeButtonText: {
    color: "#FFF",
    fontWeight: "bold",
  },
});
