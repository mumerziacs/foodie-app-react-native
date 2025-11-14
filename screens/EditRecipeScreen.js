
import React, {useState} from 'react';
import { View, Text, TextInput, Button, ScrollView, Alert } from 'react-native';
import { load, save } from '../utils/storage';

export default function EditRecipeScreen({ route, navigation }) {
  const { recipe } = route.params;
  const [name, setName] = useState(recipe.name || '');
  const [ingredients, setIngredients] = useState(recipe.ingredients || []);
  const [instructions, setInstructions] = useState(recipe.instructions || '');

  function setAt(i, text) { const c=[...ingredients]; c[i]=text; setIngredients(c); }
  function add() { setIngredients([...ingredients, '']); }

  async function saveEdit() {
    const list = await load('myRecipes') || [];
    const updated = list.map(r => r.id === recipe.id ? { ...r, name, ingredients: ingredients.filter(Boolean), instructions } : r);
    await save('myRecipes', updated);
    navigation.goBack();
  }

  return (
    <ScrollView style={{padding:16}}>
      <Text>Edit Recipe</Text>
      <TextInput value={name} onChangeText={setName} style={{borderWidth:1,padding:8,marginBottom:12}} />
      <Text>Ingredients</Text>
      {ingredients.map((ing,idx) => <TextInput key={idx} value={ing} onChangeText={t=>setAt(idx,t)} style={{borderWidth:1,padding:8,marginBottom:8}} />)}
      <Button title="Add ingredient" onPress={add} />
      <Text>Instructions</Text>
      <TextInput value={instructions} onChangeText={setInstructions} multiline style={{borderWidth:1,padding:8,height:120,textAlignVertical:'top'}} />
      <View style={{height:12}} />
      <Button title="Save Changes" onPress={saveEdit} />
    </ScrollView>
  );
}
