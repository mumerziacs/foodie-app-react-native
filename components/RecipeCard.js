
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import FavoriteToggle from './FavoriteToggle';

export default function RecipeCard({ recipe, onPress }) {
  return (
    <TouchableOpacity onPress={() => onPress(recipe)} style={{flexDirection:'row', padding:10, borderBottomWidth:1}}>
      <Image source={ recipe.image ? {uri: recipe.image} : require('../assets/placeholder.png') } style={{width:80,height:60,borderRadius:6}} />
      <View style={{flex:1, marginLeft:10}}>
        <Text style={{fontSize:16,fontWeight:'600'}}>{recipe.name}</Text>
        <Text numberOfLines={2}>{recipe.category || 'General'}</Text>
      </View>
      <FavoriteToggle recipeId={recipe.id} />
    </TouchableOpacity>
  );
}
