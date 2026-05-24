import { View, Text, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import BottomTabBar from '../components/bottom-tab-bar';

export default function AboutScreen() {
  // TODO Zadanie 1: zaimportuj AsyncStorage z '@react-native-async-storage/async-storage'

  // TODO Zadanie 1: napisz funkcję showStorage która:
  //   1. pobiera wszystkie klucze: AsyncStorage.getAllKeys()
  //   2. pobiera wszystkie wartości: AsyncStorage.multiGet(keys)
  //   3. wypisuje każdą parę [klucz, wartość] do konsoli przez console.log
  //   Pamiętaj o await i try/catch

  // TODO Zadanie 1: dodaj przycisk który wywołuje showStorage po kliknięciu

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'O aplikacji' }} />
      <View style={styles.content}>
        <Text style={styles.title}>O aplikacji</Text>
        <Text style={styles.info}>Twoje imię i nazwisko — numer albumu</Text>
        <Text style={styles.desc}>
          Aplikacja do zarządzania listą zadań.{'\n'}
          Laboratorium 3 — React Native z Expo.
        </Text>

        {/* TODO Zadanie 1: tu wstaw przycisk "Pokaż AsyncStorage" */}

      </View>
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0EFFF',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6C63FF',
    marginBottom: 12,
  },
  info: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  desc: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
});
