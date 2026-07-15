import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAuthStore } from '../store/authStore';
import { useLibraryStore } from '../store/libraryStore';

export default function ProfileScreen() {
  const { user, logout } = useAuthStore();
  const { books } = useLibraryStore();

  const read       = books.filter((b) => b.readStatus === 'read').length;
  const reading    = books.filter((b) => b.readStatus === 'reading').length;
  const wantToRead = books.filter((b) => b.readStatus === 'want_to_read').length;

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{user?.displayName?.[0]?.toUpperCase() ?? '?'}</Text>
      </View>
      <Text style={styles.name}>{user?.displayName ?? 'Reader'}</Text>
      <Text style={styles.email}>{user?.email}</Text>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statNum}>{read}</Text>
          <Text style={styles.statLabel}>Read</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNum}>{reading}</Text>
          <Text style={styles.statLabel}>Reading</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNum}>{wantToRead}</Text>
          <Text style={styles.statLabel}>Want to Read</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNum}>{books.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#0d0d0d', alignItems: 'center', paddingTop: 80, padding: 24 },
  avatar:      { width: 80, height: 80, borderRadius: 40, backgroundColor: '#7c3aed', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  avatarText:  { color: '#fff', fontSize: 32, fontWeight: '700' },
  name:        { color: '#f7f4ef', fontSize: 22, fontWeight: '700', marginBottom: 4 },
  email:       { color: '#555', fontSize: 13, marginBottom: 36 },
  statsRow:    { flexDirection: 'row', gap: 20, marginBottom: 48 },
  stat:        { alignItems: 'center' },
  statNum:     { color: '#00e5ff', fontSize: 22, fontWeight: '700', fontFamily: 'monospace' },
  statLabel:   { color: '#555', fontSize: 11, marginTop: 2 },
  logoutBtn:   { borderWidth: 1, borderColor: '#ff4d6d', borderRadius: 8, paddingHorizontal: 32, paddingVertical: 12 },
  logoutText:  { color: '#ff4d6d', fontWeight: '600' },
});
