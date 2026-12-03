
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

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

export default function CategorySection({ categories = [] }) {
  // Display only main categories
  const mainCategories = categories.filter(
    (category) =>
      category.parent_id === null &&
      mainCategoryNames.includes(category.name)
  );

  const openCategory = (category) => {
    if (category.name === "Other") {
      router.push("/category-products?categoryName=Other");
    } else {
      router.push(
        `/category-products?categoryId=${category.id}`
      );
    }
  };

  const displayedCategories = [
    ...mainCategories,
    { id: "other", name: "Other" },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Categories</Text>

        <Pressable
          onPress={() => router.push("/category-products")}
        >
          <Text style={styles.seeAll}>See all</Text>
        </Pressable>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {displayedCategories.map((category) => (
          <Pressable
            key={category.id}
            style={styles.category}
            onPress={() => openCategory(category)}
          >
            <View style={styles.emojiContainer}>
              <Text style={styles.emoji}>
                {categoryEmojis[category.name] || "🌱"}
              </Text>
            </View>

            <Text style={styles.name}>{category.name}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  seeAll: {
    color: "#2E7D32",
    fontWeight: "600",
  },
  category: {
    alignItems: "center",
    marginRight: 18,
    width: 75,
  },
  emojiContainer: {
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  emoji: {
    fontSize: 32,
  },
  name: {
    fontSize: 12,
    fontWeight: "500",
    textAlign: "center",
  },
});
