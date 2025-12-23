import { StyleSheet, Text, View } from "react-native";
import React from "react";

const Meals = ({ navigation, route }) => {
  const categoryId = route.params.categoryId;
  return (
    <View style={styles.container}>
      <Text>Meals {categoryId}</Text>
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
