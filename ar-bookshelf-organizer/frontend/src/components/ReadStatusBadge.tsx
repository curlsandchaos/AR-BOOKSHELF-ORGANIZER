import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLibraryStore } from '../store/libraryStore';
import type { ReadStatus } from '../utils/types';

const OPTIONS: ReadStatus[] = ['read', 'reading', 'want_to_read'];
const COLOR: Record<string, string> = {
  read: '#10b981', reading: '#f59e0b', want_to_read: '#7c3aed',
};

interface Props { status: ReadStatus; bookId: string; }

export default function ReadStatusBadge({ status, bookId }: Props) {
  const updateStatus = useLibraryStore((s) => s.updateReadStatus);
  const next = OPTIONS[(OPTIONS.indexOf(status) + 1) % OPTIONS.length];

  return (
    <TouchableOpacity
      style={[styles.badge, { borderColor: COLOR[status] ?? '#555' }]}
      onPress={() => updateStatus(bookId, next)}
    >
      <Text style={[styles.text, { color: COLOR[status] ?? '#555' }]}>
        {status?.replace('_', ' ') ?? 'unread'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  badge: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2, alignSelf: 'flex-start', marginTop: 4 },
  text:  { fontSize: 10, fontWeight: '600', textTransform: 'capitalize' },
});
