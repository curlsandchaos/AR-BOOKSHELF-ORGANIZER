import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import FastImage from 'react-native-fast-image';
import Icon from 'react-native-vector-icons/Ionicons';
import { useLibraryStore } from '../store/libraryStore';
import type { BookDetection } from '../utils/types';

interface Props {
  book: BookDetection;
  onClose: () => void;
}

export default function ScanResultCard({ book, onClose }: Props) {
  const { addToLibrary, addToWishlist } = useLibraryStore();

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <Icon name="close" size={20} color="#aaa" />
        </TouchableOpacity>

        <View style={styles.row}>
          <FastImage
            style={styles.cover}
            source={{ uri: book.coverUrl }}
            resizeMode={FastImage.resizeMode.cover}
          />
          <View style={styles.info}>
            <Text style={styles.title}>{book.title}</Text>
            <Text style={styles.author}>{book.author}</Text>
            <Text style={styles.genre}>{book.genre}</Text>
            <Text style={styles.meta}>{book.pageCount} pages · {book.publishedYear}</Text>
            <View style={styles.ratingRow}>
              {[1,2,3,4,5].map((s) => (
                <Icon
                  key={s}
                  name={s <= Math.round(book.rating ?? 0) ? 'star' : 'star-outline'}
                  size={14}
                  color="#f59e0b"
                />
              ))}
              <Text style={styles.ratingText}>{book.rating?.toFixed(1)}</Text>
            </View>
          </View>
        </View>

        {book.description ? (
          <ScrollView style={styles.desc} nestedScrollEnabled>
            <Text style={styles.descText}>{book.description}</Text>
          </ScrollView>
        ) : null}

        <View style={styles.actions}>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => { addToLibrary(book); onClose(); }}>
            <Text style={styles.primaryBtnText}>Add to Library</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={() => { addToWishlist(book); onClose(); }}>
            <Icon name="heart-outline" size={16} color="#00e5ff" />
            <Text style={styles.secondaryBtnText}>Wishlist</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay:      { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  card:         { backgroundColor: '#1a1a2e', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24, paddingBottom: 40 },
  closeBtn:     { position: 'absolute', top: 16, right: 16, zIndex: 10 },
  row:          { flexDirection: 'row', gap: 16, marginBottom: 16 },
  cover:        { width: 72, height: 108, borderRadius: 4 },
  info:         { flex: 1, gap: 4 },
  title:        { color: '#f7f4ef', fontSize: 16, fontWeight: '700' },
  author:       { color: '#aaa', fontSize: 13 },
  genre:        { color: '#7c3aed', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 },
  meta:         { color: '#555', fontSize: 11, fontFamily: 'monospace' },
  ratingRow:    { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 4 },
  ratingText:   { color: '#f59e0b', fontSize: 11, marginLeft: 4, fontFamily: 'monospace' },
  desc:         { maxHeight: 80, marginBottom: 16 },
  descText:     { color: '#aaa', fontSize: 12, lineHeight: 18 },
  actions:      { flexDirection: 'row', gap: 12 },
  primaryBtn:   { flex: 1, backgroundColor: '#00e5ff', borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  primaryBtnText: { color: '#0d0d0d', fontWeight: '700', fontSize: 13 },
  secondaryBtn: { borderWidth: 1, borderColor: '#00e5ff', borderRadius: 8, paddingVertical: 12, paddingHorizontal: 18, flexDirection: 'row', gap: 6, alignItems: 'center' },
  secondaryBtnText: { color: '#00e5ff', fontSize: 13 },
});
