


import { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  Modal,
} from "react-native";
import { useFocusEffect } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { getAllUsers, changeUserStatus } from "./userService";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await getAllUsers(1, 100);
      setUsers(response.data);
    } catch (error) {
      console.log("Failed to load users:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadUsers();
    }, [])
  );

  const handleStatusChange = async () => {
    try {
      setSaving(true);

      const updatedUser = await changeUserStatus(
        selectedUser.id,
        !selectedUser.is_active
      );

      setUsers((previousUsers) =>
        previousUsers.map((user) =>
          user.id === updatedUser.id ? updatedUser : user
        )
      );

      setSelectedUser(null);
    } catch (error) {
      console.log("Failed to update user:", error);
    } finally {
      setSaving(false);
    }
  };

  const filteredUsers =
    filter === "all"
      ? users
      : users.filter((user) => user.role === filter);

  const renderUser = ({ item }) => (
    <View style={styles.userCard}>
      <View style={styles.userInfo}>
        <Text style={styles.name}>{item.full_name}</Text>
        <Text style={styles.email}>{item.email}</Text>
        <Text style={styles.phone}>{item.phone || "No phone number"}</Text>

        <View style={styles.details}>
          <Text style={styles.role}>{item.role}</Text>
          <Text
            style={[
              styles.status,
              { color: item.is_active ? "#2E7D32" : "#D32F2F" },
            ]}
          >
            {item.is_active ? "Active" : "Inactive"}
          </Text>
        </View>
      </View>

      <Pressable
        style={[
          styles.actionButton,
          { backgroundColor: item.is_active ? "#D32F2F" : "#2E7D32" },
        ]}
        onPress={() => setSelectedUser(item)}
      >
        <Text style={styles.actionText}>
          {item.is_active ? "Deactivate" : "Activate"}
        </Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Manage Users</Text>
      <Text style={styles.subtitle}>
        Total users: {users.length}
      </Text>

      <View style={styles.filters}>
        {["all", "farmer", "buyer", "admin"].map((role) => (
          <Pressable
            key={role}
            style={[
              styles.filterButton,
              filter === role && styles.selectedFilter,
            ]}
            onPress={() => setFilter(role)}
          >
            <Text
              style={[
                styles.filterText,
                filter === role && styles.selectedFilterText,
              ]}
            >
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </Text>
          </Pressable>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2E7D32" />
      ) : (
        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderUser}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No users found.</Text>
          }
        />
      )}

      <Modal
        visible={!!selectedUser}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedUser(null)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>
              {selectedUser?.is_active ? "Deactivate User?" : "Activate User?"}
            </Text>

            <Text style={styles.modalMessage}>
              Are you sure you want to{" "}
              {selectedUser?.is_active ? "deactivate" : "activate"}{" "}
              {selectedUser?.full_name}?
            </Text>

            <View style={styles.modalButtons}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => setSelectedUser(null)}
                disabled={saving}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={styles.confirmButton}
                onPress={handleStatusChange}
                disabled={saving}
              >
                <Text style={styles.confirmText}>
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
  userCard: {
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  userInfo: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222",
  },
  email: {
    color: "#666",
    marginTop: 4,
  },
  phone: {
    color: "#666",
    marginTop: 3,
  },
  details: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 10,
  },
  role: {
    backgroundColor: "#E8F5E9",
    color: "#2E7D32",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: "hidden",
    textTransform: "capitalize",
  },
  status: {
    fontWeight: "600",
  },
  actionButton: {
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 7,
  },
  actionText: {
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
  confirmText: {
    color: "#FFF",
    fontWeight: "bold",
  },
});
