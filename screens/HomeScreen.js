
import React, {useState, useEffect} from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import RecipeCard from '../components/RecipeCard';
import { load } from '../utils/storage';

const sampleRecipes = [
  { id: 'r1', name: 'Pancakes', category: 'Breakfast', ingredients:['Flour','Eggs'], instructions:'Mix and cook', prepTime:'15 min', servings:2, calories:300, difficulty:'Easy' },
  { id: 'r2', name: 'Salad', category: 'Salads', ingredients:['Lettuce','Tomato'], instructions:'Mix', prepTime:'10 min', servings:1, calories:120, difficulty:'Easy' },
  { id: 'r3', name: 'Spaghetti', category: 'Italian', ingredients:['Pasta'], instructions:'Boil pasta', prepTime:'20 min', servings:2, calories:400, difficulty:'Medium' },
  { id: 'r4', name: 'Tacos', category: 'Mexican', ingredients:['Tortilla'], instructions:'Assemble', prepTime:'25 min', servings:3, calories:500, difficulty:'Medium' },
  { id: 'r5', name: 'Chicken Soup', category: 'Soups', ingredients:['Chicken'], instructions:'Cook', prepTime:'40 min', servings:4, calories:250, difficulty:'Medium' },
  { id: 'r6', name: 'Brownie', category: 'Desserts', ingredients:['Chocolate'], instructions:'Bake', prepTime:'30 min', servings:6, calories:450, difficulty:'Hard' },
  { id: 'r7', name: 'Smoothie', category: 'Drinks', ingredients:['Banana'], instructions:'Blend', prepTime:'5 min', servings:1, calories:180, difficulty:'Easy' },
  { id: 'r8', name: 'Sandwich', category: 'Snacks', ingredients:['Bread'], instructions:'Assemble', prepTime:'10 min', servings:1, calories:250, difficulty:'Easy' },
  { id: 'r9', name: 'Pizza', category: 'Dinner', ingredients:['Dough'], instructions:'Bake', prepTime:'30 min', servings:3, calories:600, difficulty:'Hard' },
  { id: 'r10', name: 'Omelette', category: 'Breakfast', ingredients:['Eggs'], instructions:'Cook', prepTime:'8 min', servings:1, calories:200, difficulty:'Easy' }
];

const categories = ["Breakfast","Lunch","Dinner","Snacks","Drinks","Mexican","Italian","Desserts","Salads","Soups","My Food"];

export default function HomeScreen({ navigation }) {
  const [recipes, setRecipes] = useState(sampleRecipes.concat());
  const [myRecipes, setMyRecipes] = useState([]);

  useEffect(() => {
    const unsub = navigation.addListener('focus', async () => {
      const saved = await load('myRecipes') || [];
      setMyRecipes(saved);
      // merge saved recipes (they may override by id)
      const merged = [...recipes.filter(r => !saved.find(s => s.id === r.id)), ...saved, ...recipes.filter(r => !saved.find(s => s.id === r.id))];
      setRecipes(merged);
    });
    return unsub;
  }, [navigation]);

  function openRecipe(recipe) {
    navigation.navigate('RecipeDetail', { recipe });
  }

  return (
    <View style={{flex:1}}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{padding:10}}>
        {categories.map((cat, i) => (
          <TouchableOpacity key={i} onPress={() => {
            if (cat === 'My Food') navigation.navigate('MyFood');
            else navigation.navigate('Home', { filter: cat });
          }} style={{marginRight:12, backgroundColor:'#eee', padding:8, borderRadius:20}}>
            <Text>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={recipes}
        keyExtractor={i => i.id}
        renderItem={({item}) => <RecipeCard recipe={item} onPress={openRecipe} />}
      />
    </View>
  );
}
