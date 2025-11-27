// app/index.tsx
import { router } from 'expo-router';
import { Alert, Button, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Button
        title="Click Me"
        onPress={() => Alert.alert('You clicked the button!')}
      />

      <View style={{ marginTop: 20 }}>
        <Button
          title="Open Camera"
          onPress={() => router.push('/camera')}
        />
      </View>

      <View style={{ marginTop: 20 }}>
        <Button
          title="View Gallery"
          onPress={() => router.push('/gallery')}
        />
      </View>

      <View style={{ marginTop: 20 }}>
        <Button
          title="Open Gesture Screen"
          onPress={() => router.push('/gesture')}
        />
      </View>
    </View>
  );
}
