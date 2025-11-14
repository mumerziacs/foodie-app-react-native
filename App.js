
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import RecipeDetail from './screens/RecipeDetail';
import FavoritesScreen from './screens/FavoritesScreen';
import MyFoodScreen from './screens/MyFoodScreen';
import AddRecipeScreen from './screens/AddRecipeScreen';
import MyRecipesScreen from './screens/MyRecipesScreen';
import EditRecipeScreen from './screens/EditRecipeScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="RecipeDetail" component={RecipeDetail} options={{ title: 'Recipe' }} />
        <Stack.Screen name="Favorites" component={FavoritesScreen} />
        <Stack.Screen name="MyFood" component={MyFoodScreen} options={{ title: 'My Food' }} />
        <Stack.Screen name="AddRecipe" component={AddRecipeScreen} options={{ title: 'Add Recipe' }} />
        <Stack.Screen name="MyRecipes" component={MyRecipesScreen} options={{ title: 'My Recipes' }} />
        <Stack.Screen name="EditRecipe" component={EditRecipeScreen} options={{ title: 'Edit Recipe' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
