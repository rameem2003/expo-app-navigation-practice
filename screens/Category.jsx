import React from "react";
import { View, Text, FlatList } from "react-native";
import { CATEGORIES } from "../data/dummy-data";
import CategoryGridTile from "../components/CategoryGridTile";

const Category = ({ navigation }) => {
  const renderCategoryItem = (itemData) => {
    const handlePress = () => {
      navigation.navigate("Meals", {
        categoryId: itemData.item.id,
      });
    };
    return (
      <CategoryGridTile
        onPress={handlePress}
        title={itemData.item.title}
        color={itemData.item.color}
      />
    );
  };

  return (
    <View>
      <FlatList
        data={CATEGORIES}
        keyExtractor={(item) => item.id}
        renderItem={renderCategoryItem}
        numColumns={2}
      />
    </View>
  );
};

export default Category;
