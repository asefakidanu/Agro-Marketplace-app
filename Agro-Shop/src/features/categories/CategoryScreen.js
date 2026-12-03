
import { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import {
  useFocusEffect,
  useLocalSearchParams,
} from "expo-router";

import { getCategories } from "./categoryService";
import { getProducts } from "../products/productService";
import ProductCard from "../products/ProductCard";

const mainCategoryNames = [
  "Vegetables",
  "Grains",
  "Fruits",
  "Dairy",
];

const categoryEmojis = {
  Vegetables: "🥦",
  Grains: "🌾",
  Fruits: "🍎",
  Dairy: "🥛",
  Other: "📦",
};

export default function CategoryScreen() {
  const { categoryId, categoryName } = useLocalSearchParams();

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(
    categoryName === "Other"
      ? "Other"
      : categoryId
        ? String(categoryId)
        : null
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSelectedCategory(
      categoryName === "Other"
        ? "Other"
        : categoryId
          ? String(categoryId)
          : null
    );
  }, [categoryId, categoryName]);

  const loadData = useCallback(async () => {
    try {
      const [categoryData, productData] = await Promise.all([
        getCategories(),
        getProducts(),
      ]);

      setCategories(categoryData);
      setProducts(productData);
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  // Get a category and all its child categories
  const getCategoryIds = (parentId) => {
    const childCategories = categories.filter(
      (category) => String(category.parent_id) === String(parentId)
    );

    let ids = [String(parentId)];

    childCategories.forEach((child) => {
      ids = [...ids, ...getCategoryIds(child.id)];
    });

    return ids;
  };

  // Find categories that belong under Other
  const getOtherCategoryIds = () => {
    const otherCategories = categories.filter(
      (category) =>
        category.parent_id === null &&
        !mainCategoryNames.includes(category.name)
    );

    let ids = [];

    otherCategories.forEach((category) => {
      ids = [...ids, ...getCategoryIds(category.id)];
    });

    return ids;
  };

  const filteredProducts = !selectedCategory
    ? products
    : selectedCategory === "Other"
      ? products.filter((product) =>
          getOtherCategoryIds().includes(String(product.category_id))
        )
      : products.filter((product) =>
          getCategoryIds(selectedCategory).includes(
            String(product.category_id)
          )
        );

  const mainCategories = categories.filter(
    (category) =>
      category.parent_id === null &&
      mainCategoryNames.includes(category.name)
  );

  const displayedCategories = [
    ...mainCategories,
    { id: "other", name: "Other" },
  ];

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#287a3d" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Categories</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Pressable
          style={[
            styles.category,
            selectedCategory === null && styles.selectedCategory,
          ]}
          onPress={() => setSelectedCategory(null)}
        >
          <Text
            style={[
              styles.categoryText,
              selectedCategory === null && styles.selectedText,
            ]}
          >
            All
          </Text>
        </Pressable>

        {displayedCategories.map((category) => {
          const value =
            category.name === "Other"
              ? "Other"
              : String(category.id);

          const selected = selectedCategory === value;

          return (
            <Pressable
              key={category.id}
              style={[
                styles.category,
                selected && styles.selectedCategory,
              ]}
              onPress={() => setSelectedCategory(value)}
            >
              <Text style={styles.categoryIcon}>
                {categoryEmojis[category.name] || "🌱"}
              </Text>

              <Text
                style={[
                  styles.categoryText,
                  selected && styles.selectedText,
                ]}
              >
                {category.name}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Text style={styles.productHeading}>Products</Text>

      {filteredProducts.length === 0 ? (
        <Text style={styles.emptyText}>
          No products found in this category.
        </Text>
      ) : (
        <View>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  category: {
    padding: 12,
    marginRight: 10,
    borderRadius: 10,
    backgroundColor: "#f1f1f1",
    alignItems: "center",
  },
  selectedCategory: {
    backgroundColor: "#287a3d",
  },
  categoryIcon: {
    fontSize: 22,
    marginBottom: 5,
  },
  categoryText: {
    fontSize: 14,
    color: "#333",
  },
  selectedText: {
    color: "#fff",
    fontWeight: "bold",
  },
  productHeading: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 15,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 25,
    color: "#777",
  },
});
