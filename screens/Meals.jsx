import React, { useEffect, useLayoutEffect } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { CATEGORIES, MEALS } from "../data/dummy-data";
import MealItem from "../components/MealItem";

const Meals = ({ navigation, route }) => {
  const categoryId = route.params.categoryId;
  const title = CATEGORIES.find((cat) => cat.id === categoryId).title;

  let targetMeals = MEALS.filter(
    (meal) => meal.categoryIds.indexOf(categoryId) >= 0
  );

  const renderMealItem = (itemData) => {
    const handlePress = () => {
      navigation.navigate("MealDetail", {
        mealId: itemData.item.id,
      });
    };
    return (
      <MealItem
        title={itemData.item.title}
        imageUrl={itemData.item.imageUrl}
        duration={itemData.item.duration}
        complexity={itemData.item.complexity}
        affordability={itemData.item.affordability}
        onPress={handlePress}
      />
    );
  };

  // useEffect(() => {
  //   navigation.setOptions({
  //     title: title,
  //   });
  // }, [navigation]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: title,
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <FlatList
        data={targetMeals}
        keyExtractor={(item) => item.id}
        renderItem={renderMealItem}
      />
    </View>
  );
};

export default Meals;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
