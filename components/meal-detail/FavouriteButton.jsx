import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";

const FavouriteButton = ({ id, icon, color }) => {
  return (
    <Pressable
      onPress={() => console.log(id)}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Ionicons name={icon} size={24} color={color} />
    </Pressable>
  );
};

export default FavouriteButton;

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },
});
