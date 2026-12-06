


import { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  Modal,
} from "react-native";
import { useFocusEffect } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  getAllProducts,
  changeProductStatus,
  deleteProduct,
} from "./adminProductService";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [action, setAction] = useState("");
  const [saving, setSaving] = useState(false);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getAllProducts();
      setProducts(data);
    } catch (error) {
      console.log("Failed to load products:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadProducts();
    }, [])
  );

  const handleAction = async () => {
    try {
      setSaving(true);

      if (action === "delete") {
        await deleteProduct(selectedProduct.id);

        setProducts((previous) =>
          previous.filter((product) => product.id !== selectedProduct.id)
        );
      } else {
        const status =
          selectedProduct.status === "available"
            ? "unavailable"
            : "available";

        const updatedProduct = await changeProductStatus(
          selectedProduct.id,
          status
        );

        setProducts((previous) =>
          previous.map((product) =>
            product.id === updatedProduct.id ? updatedProduct : product
          )
        );
      }

      setSelectedProduct(null);
      setAction("");
    } catch (error) {
      console.log("Failed to update product:", error);
    } finally {
      setSaving(false);
    }
  };

  const filteredProducts =
    filter === "all"
      ? products
      : products.filter((product) => product.status === filter);

  const renderProduct = ({ item }) => (
    <View style={styles.productCard}>
      {item.image_url ? (
        <Image source={{ uri: item.image_url }} style={styles.productImage} />
      ) : (
        <View style={styles.noImage}>
          <Text style={styles.noImageText}>No Image</Text>
        </View>
      )}

      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.detail}>
          Farmer: {item.farmer_name}
        </Text>
        <Text style={styles.detail}>
          Category: {item.category_name || "Other"}
        </Text>
        <Text style={styles.price}>
          ETB {Number(item.price).toFixed(2)} / {item.unit}
        </Text>
        <Text style={styles.detail}>
          Stock: {item.quantity}
        </Text>

        <Text
          style={[
            styles.status,
            {
              color:
                item.status === "available" ? "#2E7D32" : "#D32F2F",
            },
          ]}
        >
          {item.status}
        </Text>

        <View style={styles.actions}>
          <Pressable
            style={styles.statusButton}
            onPress={() => {
              setSelectedProduct(item);
              setAction("status");
            }}
          >
            <Text style={styles.buttonText}>
              Change Status
            </Text>
          </Pressable>

          <Pressable
            style={styles.deleteButton}
            onPress={() => {
              setSelectedProduct(item);
              setAction("delete");
            }}
          >
            <Text style={styles.buttonText}>Delete</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Manage Products</Text>
      <Text style={styles.subtitle}>
        Total products: {products.length}
      </Text>

      <View style={styles.filters}>
        {["all", "available", "unavailable"].map((status) => (
          <Pressable
            key={status}
            style={[
              styles.filterButton,
              filter === status && styles.selectedFilter,
            ]}
            onPress={() => setFilter(status)}
          >
            <Text
              style={[
                styles.filterText,
                filter === status && styles.selectedFilterText,
              ]}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Text>
          </Pressable>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2E7D32" />
      ) : (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderProduct}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No products found.</Text>
          }
        />
      )}

      <Modal
        visible={!!selectedProduct}
        transparent
        animationType="fade"
        onRequestClose={() => {
          setSelectedProduct(null);
          setAction("");
        }}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>
              {action === "delete" ? "Delete Product?" : "Change Product Status?"}
            </Text>

            <Text style={styles.modalMessage}>
              {action === "delete"
                ? `Are you sure you want to delete ${selectedProduct?.name}?`
                : `Change ${selectedProduct?.name} to ${
                    selectedProduct?.status === "available"
                      ? "unavailable"
                      : "available"
                  }?`}
            </Text>

            <View style={styles.modalButtons}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => {
                  setSelectedProduct(null);
                  setAction("");
                }}
                disabled={saving}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={[
                  styles.confirmButton,
                  action === "delete" && styles.deleteButton,
                ]}
                onPress={handleAction}
                disabled={saving}
              >
                <Text style={styles.buttonText}>
                  {saving ? "Please wait..." : "Confirm"}
                </Text>
              </Pressable>
            </View>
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
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
  },
  subtitle: {
    color: "#666",
    marginTop: 5,
    marginBottom: 18,
  },
  filters: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#E5E5E5",
  },
  selectedFilter: {
    backgroundColor: "#2E7D32",
  },
  filterText: {
    color: "#333",
    textTransform: "capitalize",
  },
  selectedFilterText: {
    color: "#FFF",
  },
  list: {
    paddingBottom: 20,
  },
  productCard: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    flexDirection: "row",
    gap: 12,
  },
  productImage: {
    width: 105,
    height: 115,
    borderRadius: 8,
    backgroundColor: "#EEE",
  },
  noImage: {
    width: 105,
    height: 115,
    borderRadius: 8,
    backgroundColor: "#EEE",
    justifyContent: "center",
    alignItems: "center",
  },
  noImageText: {
    color: "#777",
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 5,
  },
  detail: {
    fontSize: 13,
    color: "#666",
    marginTop: 3,
  },
  price: {
    color: "#2E7D32",
    fontWeight: "bold",
    marginTop: 5,
  },
  status: {
    fontWeight: "600",
    marginTop: 6,
    textTransform: "capitalize",
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10,
  },
  statusButton: {
    backgroundColor: "#2E7D32",
    padding: 8,
    borderRadius: 6,
  },
  deleteButton: {
    backgroundColor: "#D32F2F",
    padding: 8,
    borderRadius: 6,
  },
  buttonText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 12,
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
    alignItems: "center",
    padding: 20,
  },
  modal: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 12,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  modalMessage: {
    color: "#555",
    marginTop: 12,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  cancelButton: {
    padding: 10,
  },
  cancelText: {
    color: "#555",
  },
  confirmButton: {
    backgroundColor: "#2E7D32",
    padding: 10,
    borderRadius: 6,
  },
});
