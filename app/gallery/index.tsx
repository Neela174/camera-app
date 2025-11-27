import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Sharing from 'expo-sharing';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

const GalleryScreen = () => {
  const [images, setImages] = useState([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImageUri, setSelectedImageUri] = useState(null);

  useEffect(() => {
    loadImages();
  }, []);

  const loadImages = async () => {
    const storedImages = await AsyncStorage.getItem('savedImages');
    if (storedImages) {
      setImages(JSON.parse(storedImages));
    }
  };

  const saveImages = async (updatedImages) => {
    await AsyncStorage.setItem('savedImages', JSON.stringify(updatedImages));
    setImages(updatedImages);
  };

  const toggleFavorite = async (uri) => {
    const updatedImages = images.map((img) =>
      img.uri === uri ? { ...img, isFavorite: !img.isFavorite } : img
    );
    await saveImages(updatedImages);
  };

  const deleteImage = async (uri) => {
    Alert.alert(
      'Delete Image',
      'Are you sure you want to delete this image?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          onPress: async () => {
            const updatedImages = images.filter((img) => img.uri !== uri);
            await saveImages(updatedImages);
          },
          style: 'destructive',
        },
      ]
    );
  };

  const shareImage = async (uri) => {
    try {
      await Sharing.shareAsync(uri);
    } catch (error) {
      alert('Error sharing image');
    }
  };

  const toggleFilter = () => {
    setShowFavoritesOnly(!showFavoritesOnly);
  };

  const filteredImages = images.filter((img) => {
    const matchesFavorite = showFavoritesOnly ? img.isFavorite : true;
    const matchesSearch = img.title
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesFavorite && matchesSearch;
  });

  const renderItem = ({ item }) => (
    <View style={styles.imageContainer}>
      {item.uri && (
        <TouchableOpacity
          onPress={() => {
            setSelectedImageUri(item.uri);
            setModalVisible(true);
          }}
        >
          <Image
            source={{ uri: item.uri }}
            style={{ width: '100%', height: 200 }}
            resizeMode="cover"
          />
        </TouchableOpacity>
      )}

      <Text style={styles.timestamp}>{item.timestamp}</Text>
      {item.title ? <Text style={styles.title}>{item.title}</Text> : null}

      <View style={styles.buttonRow}>
        <TouchableOpacity onPress={() => toggleFavorite(item.uri)}>
          <Ionicons
            name={item.isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color={item.isFavorite ? 'red' : 'gray'}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => shareImage(item.uri)}>
          <Ionicons name="share-social" size={24} color="blue" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => deleteImage(item.uri)}>
          <Ionicons name="trash" size={24} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* 🖼️ Simple fullscreen image modal (tap to close) */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
          <View style={styles.modalContainer}>
            <Image
              source={{ uri: selectedImageUri }}
              style={styles.fullscreenImage}
              resizeMode="contain"
            />
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      <TextInput
        style={styles.searchInput}
        placeholder="Search by title..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <Button
        title={showFavoritesOnly ? 'Show All Images' : 'Show Favorites Only'}
        onPress={toggleFilter}
      />

      {filteredImages.length === 0 ? (
        <Text style={styles.emptyText}>No images match your search.</Text>
      ) : (
        <FlatList
          data={filteredImages}
          keyExtractor={(item) => item.uri}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
};

export default GalleryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
  },
  list: {
    paddingBottom: 20,
  },
  imageContainer: {
    marginBottom: 20,
    borderRadius: 10,
    overflow: 'hidden',
    borderColor: '#ccc',
    borderWidth: 1,
    backgroundColor: '#f9f9f9',
  },
  timestamp: {
    fontSize: 12,
    color: '#777',
    marginTop: 5,
    textAlign: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#444',
    textAlign: 'center',
    marginBottom: 5,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    backgroundColor: '#eee',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
    color: '#888',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullscreenImage: {
    width: '100%',
    height: '100%',
  },
});
