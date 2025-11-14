
import React, {useState, useEffect} from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { load, save } from '../utils/storage';

export default function FavoriteToggle({ recipeId }) {
  const [fav, setFav] = useState(false);

  useEffect(() => {
    (async () => {
      const list = await load('favorites') || [];
      setFav(list.includes(recipeId));
    })();
  }, [recipeId]);

  async function toggle() {
    const list = await load('favorites') || [];
    let next;
    if (list.includes(recipeId)) {
      next = list.filter(id => id !== recipeId);
      setFav(false);
    } else {
      next = [...list, recipeId];
      setFav(true);
    }
    await save('favorites', next);
  }

  return (
    <TouchableOpacity onPress={toggle} style={{padding:8}}>
      <Ionicons name={fav ? 'heart' : 'heart-outline'} size={26} color="tomato" />
    </TouchableOpacity>
  )
}
