
import React, {useState, useEffect} from 'react';
import { View, FlatList, Text, TouchableOpacity, Image, Alert } from 'react-native';
import { load, save } from '../utils/storage';

export default function MyRecipesScreen({ navigation }) {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const unsub = navigation.addListener('focus', loadData);
    return unsub;
  }, [navigation]);

  async function loadData() {
    const list = await load('myRecipes') || [];
    setRecipes(list);
  }

  async function deleteRecipe(id) {
    Alert.alert('Delete', 'Delete this recipe?', [
      {text:'Cancel', style:'cancel'},
      {text:'Delete', style:'destructive', onPress: async () => {
        const list = (await load('myRecipes')) || [];
        const filtered = list.filter(r=>r.id !== id);
        await save('myRecipes', filtered);
        setRecipes(filtered);
      }}
    ]);
  }

  function renderItem({item}) {
    return (
      <View style={{padding:12, borderBottomWidth:1}}>
        <TouchableOpacity onPress={() => navigation.navigate('RecipeDetail',{recipe:item})}>
          <Text style={{fontSize:16,fontWeight:'600'}}>{item.name}</Text>
        </TouchableOpacity>
        {item.image ? <Image source={{uri:item.image}} style={{width:100,height:60,marginTop:8}} /> : null}
        <View style={{flexDirection:'row', marginTop:8}}>
          <TouchableOpacity onPress={() => navigation.navigate('EditRecipe',{recipe:item})}><Text style={{marginRight:16}}>Edit</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => deleteRecipe(item.id)}><Text>Delete</Text></TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={{flex:1}}>
      {recipes.length===0 ? <Text style={{padding:12}}>No recipes yet.</Text> :
      <FlatList data={recipes} keyExtractor={r=>r.id} renderItem={renderItem} />}
    </View>
  );
}
