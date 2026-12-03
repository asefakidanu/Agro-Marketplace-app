
import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Keyboard,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";

import { getCategories } from "../categories/categoryService";
import { addProduct } from "./productService";

const mainCategoryNames = [
  "Vegetables",
  "Grains",
  "Fruits",
  "Dairy",
];

export default function AddProduct() {
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("");
  const [quantity, setQuantity] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load categories from the database
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.log(
          "Category error:",
          error.response?.data || error.message
        );
        Alert.alert("Error", "Could not load categories");
      }
    };

    loadCategories();
  }, []);

  // Find a category by its name
  const findCategory = (categoryName) => {
    return categories.find(
      (category) =>
        category.name.toLowerCase() === categoryName.toLowerCase()
    );
  };

  // Select a main category
  const selectMainCategory = (categoryName) => {
    const category = findCategory(categoryName);

    if (!category) {
      Alert.alert("Error", `${categoryName} category was not found`);
      return;
    }

    setSelectedGroup(categoryName);
    setCategoryId(String(category.id));
  };

  // Select Other
  const selectOther = () => {
    setSelectedGroup("Other");
    setCategoryId("");
  };

  // Select Livestock or Root Crops
  const selectOtherCategory = (category) => {
    setCategoryId(String(category.id));
  };

  // Select image
  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission required",
        "Please allow photo library access"
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  // Add product
  const handleSubmit = async () => {
    if (!name.trim() || !price || !unit.trim() || !quantity) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    if (
      !Number.isFinite(Number(price)) ||
      !Number.isFinite(Number(quantity)) ||
      Number(price) < 0 ||
      Number(quantity) < 0
    ) {
      Alert.alert(
        "Error",
        "Enter valid non-negative price and quantity"
      );
      return;
    }

    if (!categoryId) {
      Alert.alert("Error", "Please select a product category");
      return;
    }

    try {
      setLoading(true);

      const product = await addProduct({
        name: name.trim(),
        category_id: categoryId,
        description: description.trim(),
        price,
        unit: unit.trim(),
        quantity,
        image,
      });

      console.log("Product created:", product);

      Keyboard.dismiss();
      router.replace("/(tabs)/my-products");
    } catch (error) {
      console.log("Product error:", error);
      console.log("Backend response:", error.response?.data);

      Alert.alert(
        "Error",
        error.response?.data?.message ||
          error.message ||
          "Could not add product"
      );
    } finally {
      setLoading(false);
    }
  };

  // Existing categories that belong under Other
  const otherCategories = categories.filter((category) =>
    ["Livestock", "Root Crops"].includes(category.name)
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" backgroundColor="#fff" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={true}
      >
        <Text style={styles.title}>Add Product</Text>

        <Text style={styles.label}>Product Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter product name"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Category *</Text>

        <View style={styles.categories}>
          {mainCategoryNames.map((categoryName) => {
            const category = findCategory(categoryName);
            const selected =
              selectedGroup === categoryName;

            return (
              <TouchableOpacity
                key={categoryName}
                style={[
                  styles.category,
                  selected && styles.selectedCategory,
                ]}
                onPress={() => selectMainCategory(categoryName)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selected && styles.selectedCategoryText,
                  ]}
                >
                  {categoryName}
                </Text>
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity
            style={[
              styles.category,
              selectedGroup === "Other" && styles.selectedCategory,
            ]}
            onPress={selectOther}
          >
            <Text
              style={[
                styles.categoryText,
                selectedGroup === "Other" &&
                  styles.selectedCategoryText,
              ]}
            >
              Other
            </Text>
          </TouchableOpacity>
        </View>

        {selectedGroup === "Other" && (
          <View style={styles.subcategoryContainer}>
            <Text style={styles.subcategoryTitle}>
              Select Other Category
            </Text>

            <View style={styles.categories}>
              {otherCategories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={[
                    styles.category,
                    String(categoryId) === String(category.id) &&
                      styles.selectedCategory,
                  ]}
                  onPress={() => selectOtherCategory(category)}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      String(categoryId) === String(category.id) &&
                        styles.selectedCategoryText,
                    ]}
                  >
                    {category.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Enter product description"
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <Text style={styles.label}>Price (ETB) *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter price"
          value={price}
          onChangeText={setPrice}
          keyboardType="decimal-pad"
        />

        <Text style={styles.label}>Unit *</Text>
        <TextInput
          style={styles.input}
          placeholder="Example: kg, quintal, piece"
          value={unit}
          onChangeText={setUnit}
        />

        <Text style={styles.label}>Quantity *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter quantity"
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="decimal-pad"
        />

        <Text style={styles.label}>Product Image</Text>

        <TouchableOpacity
          style={styles.imageButton}
          onPress={pickImage}
        >
          <Text style={styles.imageButtonText}>
            {image ? "Change Image" : "Choose Image"}
          </Text>
        </TouchableOpacity>

        {image && (
          <Image
            source={{ uri: image.uri }}
            style={styles.preview}
          />
        )}

        <TouchableOpacity
          style={[
            styles.submitButton,
            loading && styles.disabledButton,
          ]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitText}>Add Product</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
  },
  textArea: {
    height: 90,
    textAlignVertical: "top",
  },
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  category: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
  },
  selectedCategory: {
    backgroundColor: "#2E7D32",
    borderColor: "#2E7D32",
  },
  categoryText: {
    color: "#333",
  },
  selectedCategoryText: {
    color: "#fff",
  },
  subcategoryContainer: {
    marginTop: 15,
    padding: 12,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
  },
  subcategoryTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 10,
  },
  imageButton: {
    padding: 14,
    backgroundColor: "#eee",
    borderRadius: 8,
    alignItems: "center",
  },
  imageButtonText: {
    color: "#333",
    fontWeight: "600",
  },
  preview: {
    width: "100%",
    height: 180,
    borderRadius: 8,
    marginTop: 12,
  },
  submitButton: {
    backgroundColor: "#2E7D32",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 25,
  },
  disabledButton: {
    opacity: 0.6,
  },
  submitText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
