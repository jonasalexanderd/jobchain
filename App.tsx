/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { Keyboard, Pressable, StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { Input } from './src/components/common/input';
import { useState } from 'react';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [text, setText] = useState<string>('')

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Pressable onPress={() => Keyboard.dismiss()} style={{width: '100%', height: '100%', paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center'}}>

        <Input value={text} onChangeText={setText} label="Correo electrónico" placeholder="Escribe tu correo electrónico" />
      </Pressable>
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
