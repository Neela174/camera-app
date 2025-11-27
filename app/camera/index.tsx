import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import {
  Alert,
  Button,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const CameraScreen = () => {
  const [imageUri, setImageUri] = useState(null);
  const [title, setTitle] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const openCamera = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: 'Images',
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      setModalVisible(true); // Show modal to enter title
    }
  };

  const saveImage = async () => {
    const newImage = {
      uri: imageUri,
      timestamp: new Date().toLocaleString(),
      isFavorite: false,
      title: title || '',
    };

    const stored = await AsyncStorage.getItem('savedImages');
    const images = stored ? JSON.parse(stored) : [];

    images.push(newImage);
    await AsyncStorage.setItem('savedImages', JSON.stringify(images));

    // Reset
    setImageUri(null);
    setTitle('');
    setModalVisible(false);
    Alert.alert('Saved', 'Image saved successfully!');
  };

  return (
    <View style={styles.container}>
      <Button title="Open Camera" onPress={openCamera} />

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Enter Image Title</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Type something..."
              style={styles.input}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  setModalVisible(false);
                  setImageUri(null);
                  setTitle('');
                }}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.button} onPress={saveImage}>
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default CameraScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderColor: '#aaa',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 15,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: '#0080ff',
    padding: 10,
    borderRadius: 5,
    width: '48%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
