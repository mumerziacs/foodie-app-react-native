
import AsyncStorage from '@react-native-async-storage/async-storage';

export async function save(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('Save error', e);
  }
}

export async function load(key) {
  try {
    const json = await AsyncStorage.getItem(key);
    return json ? JSON.parse(json) : null;
  } catch (e) {
    console.warn('Load error', e);
    return null;
  }
}
