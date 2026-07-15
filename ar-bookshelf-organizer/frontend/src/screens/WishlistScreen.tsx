import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import FastImage from 'react-native-fast-image';
import Icon from 'react-native-vector-icons/Ionicons';
import { useLibraryStore } from '../store/libraryStore';
import type { Book } from '../utils/types';

export default function WishlistScreen() {
  const { wishlist, fetchWishlist, removeFromWishlist, addToLibrary } = useLibraryStore();

  useEffect(() => { fetchWishlist(); }, []);

  const renderItem = ({ item }: { item: Book }) => (
    <View style={styles.card}>
      <FastImage
        style={styles.cover}
        source={{ uri: item.coverUrl }}
        resizeMode={FastImage.resizeMode.cover}
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.author}>{item.author}</Text>
        <Text style={styles.genre}>{item.genre}</Text>
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => addToLibrary(item)}
          >
            <Text style={styles.addBtnText}>+ Add to Library</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => removeFromWishlist(item.id)}>
            <Icon name="trash-outline" size={18} color="#ff4d6d" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Wishlist</Text>
      <FlatList
        data={wishlist}
        keyExtractor={(b) => b.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 40 }}
        ListEmptyComponent={
          <Text style={styles.empty}>Your wishlist is empty. Scan a friend's shelf!</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d0d', padding: 20, paddingTop: 60 },
  heading:   { color: '#f7f4ef', fontSize: 28, fontWeight: '700', marginBottom: 20 },
  card:      { flexDirection: 'row', backgroundColor: '#1a1a2e', borderRadius: 10, marginBottom: 12, overflow: 'hidden' },
  cover:     { width: 60, height: 90 },
  info:      { flex: 1, padding: 12, gap: 3 },
  title:     { color: '#f7f4ef', fontSize: 14, fontWeight: '600' },
  author:    { color: '#aaa', fontSize: 12 },
  genre:     { color: '#7c3aed', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 },
  actions:   { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 6 },
  addBtn:    { backgroundColor: 'rgba(0,229,255,0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 4 },
  addBtnText:{ color: '#00e5ff', fontSize: 11, fontWeight: '600' },
  empty:     { color: '#555', textAlign: 'center', marginTop: 60, fontSize: 14 },
});
