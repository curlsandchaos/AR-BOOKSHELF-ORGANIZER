import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, StyleSheet,
  TextInput, TouchableOpacity, ActivityIndicator,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { useLibraryStore } from '../store/libraryStore';
import ReadStatusBadge from '../components/ReadStatusBadge';
import type { Book, ReadStatus } from '../utils/types';

const FILTERS: ReadStatus[] = ['all', 'read', 'reading', 'want_to_read'];

export default function LibraryScreen() {
  const { books, fetchBooks, loading } = useLibraryStore();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<ReadStatus>('all');

  useEffect(() => { fetchBooks(); }, []);

  const filtered = books.filter((b) => {
    const matchesQuery =
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === 'all' || b.readStatus === filter;
    return matchesQuery && matchesFilter;
  });

  const renderBook = ({ item }: { item: Book }) => (
    <View style={styles.bookCard}>
      <FastImage
        style={styles.cover}
        source={{ uri: item.coverUrl, priority: FastImage.priority.normal }}
        resizeMode={FastImage.resizeMode.cover}
      />
      <View style={styles.bookInfo}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.author}>{item.author}</Text>
        <Text style={styles.genre}>{item.genre}</Text>
        <ReadStatusBadge status={item.readStatus} bookId={item.id} />
      </View>
      <Text style={styles.pages}>{item.pageCount}pp</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Library</Text>

      <TextInput
        style={styles.search}
        placeholder="Search title or author…"
        placeholderTextColor="#555"
        value={query}
        onChangeText={setQuery}
      />

      <View style={styles.filters}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f.replace('_', ' ')}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator color="#00e5ff" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(b) => b.id}
          renderItem={renderBook}
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.empty}>No books found. Scan your shelf to add some!</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d0d', padding: 20, paddingTop: 60 },
  heading:   { color: '#f7f4ef', fontSize: 28, fontWeight: '700', marginBottom: 16 },
  search:    { backgroundColor: '#1a1a2e', color: '#f7f4ef', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 10, fontSize: 14, marginBottom: 12 },
  filters:   { flexDirection: 'row', gap: 8, marginBottom: 20 },
  filterBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#333' },
  filterBtnActive: { borderColor: '#00e5ff', backgroundColor: 'rgba(0,229,255,0.1)' },
  filterText: { color: '#666', fontSize: 12, textTransform: 'capitalize' },
  filterTextActive: { color: '#00e5ff' },

  bookCard:  { flexDirection: 'row', backgroundColor: '#1a1a2e', borderRadius: 10, marginBottom: 12, overflow: 'hidden' },
  cover:     { width: 60, height: 90 },
  bookInfo:  { flex: 1, padding: 12, gap: 3 },
  title:     { color: '#f7f4ef', fontSize: 15, fontWeight: '600' },
  author:    { color: '#aaa', fontSize: 12 },
  genre:     { color: '#7c3aed', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 },
  pages:     { padding: 12, color: '#444', fontSize: 11, alignSelf: 'flex-end', fontFamily: 'monospace' },
  empty:     { color: '#555', textAlign: 'center', marginTop: 60, fontSize: 14 },
});
