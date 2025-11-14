
import React, {useEffect, useState} from 'react';
import { View, FlatList, Text } from 'react-native';
import { load } from '../utils/storage';
import RecipeCard from '../components/RecipeCard';

export default function FavoritesScreen({ navigation }) {
  const [favorites, setFavorites] = useState([]);
  const [recipesMap, setRecipesMap] = useState({});

  useEffect(() => {
    const unsub = navigation.addListener('focus', async () => {
      const favIds = await load('favorites') || [];
      const all = await load('myRecipes') || [];
      // also include sample recipes from HomeScreen if needed — simple approach: load myRecipes only
      const favs = all.filter(r => favIds.includes(r.id));
      setFavorites(favs);
    });
    return unsub;
  }, [navigation]);

  return (
    <View style={{flex:1}}>
      {favorites.length===0 ? <Text style={{padding:12}}>No favorites yet.</Text> :
      <FlatList data={favorites} keyExtractor={i=>i.id} renderItem={({item}) => <RecipeCard recipe={item} onPress={(r)=>navigation.navigate('RecipeDetail',{recipe:r})} />} />}
    </View>
  );
}
