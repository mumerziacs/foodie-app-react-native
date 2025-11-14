
import React from 'react';
import { View, Text, Button } from 'react-native';

export default function MyFoodScreen({ navigation }) {
  return (
    <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
      <Text style={{fontSize:18, marginBottom:12}}>My Food</Text>
      <Button title="Add New Recipe" onPress={() => navigation.navigate('AddRecipe')} />
      <View style={{height:12}} />
      <Button title="My Recipes" onPress={() => navigation.navigate('MyRecipes')} />
    </View>
  );
}
