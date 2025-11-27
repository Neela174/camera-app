// app/gesture.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Sharing from 'expo-sharing';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Animated, Image, PanResponder, StyleSheet, Text, View } from 'react-native';

export default function GestureScreen() {
  const [lastImageUri, setLastImageUri] = useState<string | null>(null);
  const pan = useRef(new Animated.ValueXY()).current;

  // 1️⃣ Load last image
  useEffect(() => {
    const fetchLastImage = async () => {
      const saved = await AsyncStorage.getItem('savedImages');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.length > 0) {
          setLastImageUri(parsed[parsed.length - 1].uri);
        }
      }
    };
    fetchLastImage();
  }, []);

  // 2️⃣ Swipe down gesture detection
  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, gestureState) => Math.abs(gestureState.dy) > 20,
    onPanResponderRelease: (_, gesture) => {
      if (gesture.dy > 100) {
        if (lastImageUri) {
          shareImage(lastImageUri);
        } else {
          Alert.alert('No image found to share');
        }
      }
    },
  });

  // 3️⃣ Share function
  const shareImage = async (uri: string) => {
    try {
      const available = await Sharing.isAvailableAsync();
      if (!available) {
        Alert.alert('Sharing not available on this device');
        return;
      }
      await Sharing.shareAsync(uri);
    } catch (error) {
      console.log('Sharing error:', error);
    }
  };

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <Text style={styles.instruction}>⬇️ Swipe down to share last photo</Text>
      {lastImageUri && (
        <Image source={{ uri: lastImageUri }} style={styles.image} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eef',
    padding: 20,
  },
  instruction: {
    fontSize: 18,
    marginBottom: 20,
    color: '#333',
  },
  image: {
    width: 250,
    height: 300,
    borderRadius: 10,
    borderColor: '#aaa',
    borderWidth: 1,
  },
});
