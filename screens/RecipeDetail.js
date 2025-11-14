
import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import FavoriteToggle from '../components/FavoriteToggle';

export default function RecipeDetail({ route }) {
  const { recipe } = route.params;

  return (
    <ScrollView style={{padding:16}}>
      <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
        <Text style={{fontSize:22, fontWeight:'700'}}>{recipe.name}</Text>
        <FavoriteToggle recipeId={recipe.id} />
      </View>
      <Image source={ recipe.image ? {uri: recipe.image} : require('../assets/placeholder.png') } style={{width:'100%', height:200, marginTop:12, borderRadius:8}} />

      <Text style={{marginTop:12, fontWeight:'600'}}>Ingredients</Text>
      { (recipe.ingredients || []).map((ing,idx) => <Text key={idx}>• {ing}</Text>) }

      <Text style={{marginTop:12, fontWeight:'600'}}>Instructions</Text>
      <Text>{recipe.instructions || 'No instructions provided.'}</Text>

      <Text style={{marginTop:12}}>Prep Time: {recipe.prepTime || 'N/A'}</Text>
      <Text>Servings: {recipe.servings || 'N/A'}</Text>
      <Text>Calories: {recipe.calories || 'N/A'}</Text>
      <Text>Difficulty: {recipe.difficulty || 'N/A'}</Text>
    </ScrollView>
  );
}
