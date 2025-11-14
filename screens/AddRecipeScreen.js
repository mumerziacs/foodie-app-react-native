
import React, {useState} from 'react';
import { View, Text, TextInput, Button, ScrollView, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { save, load } from '../utils/storage';
import { v4 as uuidv4 } from 'uuid';

export default function AddRecipeScreen({ navigation }) {
  const [name, setName] = useState('');
  const [image, setImage] = useState(null);
  const [ingredients, setIngredients] = useState(['']);
  const [instructions, setInstructions] = useState('');

  async function pickImage() {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return Alert.alert('Permission required');
    const res = await ImagePicker.launchImageLibraryAsync({quality:0.6});
    if (!res.cancelled) setImage(res.uri);
  }

  function setIngredientAt(i, text) {
    const c = [...ingredients]; c[i]=text; setIngredients(c);
  }
  function addIngredient() { setIngredients([...ingredients, '']); }

  async function saveRecipe() {
    if (!name) return Alert.alert('Enter name');
    const id = uuidv4();
    const recipe = { id, name, image, ingredients: ingredients.filter(Boolean), instructions, prepTime:'', servings:'', calories:'', difficulty:'' };
    const list = await load('myRecipes') || [];
    list.unshift(recipe);
    await save('myRecipes', list);
    navigation.navigate('MyRecipes');
  }

  return (
    <ScrollView style={{padding:16}}>
      <Text>Recipe Name</Text>
      <TextInput value={name} onChangeText={setName} style={{borderWidth:1,padding:8,marginBottom:12}} />

      <Text>Image</Text>
      {image ? <Image source={{uri:image}} style={{width:200,height:120,marginVertical:8}} /> : null}
      <Button title="Pick Image" onPress={pickImage} />

      <Text style={{marginTop:12}}>Ingredients</Text>
      {ingredients.map((ing,idx) => (
        <TextInput key={idx} value={ing} placeholder={'Ingredient '+(idx+1)} onChangeText={t=>setIngredientAt(idx,t)} style={{borderWidth:1,padding:8,marginBottom:8}} />
      ))}
      <Button title="Add ingredient" onPress={addIngredient} />

      <Text style={{marginTop:12}}>Instructions</Text>
      <TextInput value={instructions} onChangeText={setInstructions} multiline style={{borderWidth:1,padding:8,height:120,textAlignVertical:'top'}} />

      <View style={{height:12}} />
      <Button title="Save Recipe" onPress={saveRecipe} />
    </ScrollView>
  );
}
