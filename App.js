import { StatusBar } from "expo-status-bar";
import Category from "./screens/Category";
import { Button, StyleSheet, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Meals from "./screens/Meals";
import { CATEGORIES, MEALS } from "./data/dummy-data";
import MealDetails from "./screens/MealDetails";
import FavouriteButton from "./components/meal-detail/FavouriteButton";

const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerTintColor: "white",
            headerStyle: { backgroundColor: "#3d1900ff" },
            contentStyle: { backgroundColor: "#5a2804ff" },
          }}
        >
          <Stack.Screen
            options={{
              title: "All Categories",
              // headerTitleAlign: "center",
            }}
            name="MealsCategories"
            component={Category}
          />
          <Stack.Screen
            // options={({ route, navigation }) => {
            //   const categoryId = route.params.categoryId;
            //   let title = CATEGORIES.find((cat) => cat.id === categoryId).title;
            //   return {
            //     title: title,
            //   };
            // }}
            name="Meals"
            component={Meals}
          />
          <Stack.Screen
            // options={{
            //   headerRight: () => (
            //     <Text style={{ color: "white" }}>Favorite</Text>
            //   ),
            // }}

            options={({ route }) => {
              const mealId = route.params.mealId;
              const selectedMeal = MEALS.find((meal) => meal.id === mealId);

              return {
                headerTitle: selectedMeal.title,
                headerTitleAlign: "center",
                headerRight: () => (
                  <FavouriteButton id={mealId} icon="star" color="white" />
                ),
              };
            }}
            name="MealDetail"
            component={MealDetails}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
