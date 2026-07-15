import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import type { BookDetection } from '../utils/types';

const { width, height } = Dimensions.get('window');

interface Props {
  detections: BookDetection[];
  onSelectBook: (book: BookDetection) => void;
}

const STATUS_COLOR: Record<string, string> = {
  read:         '#10b981',
  reading:      '#f59e0b',
  want_to_read: '#7c3aed',
  unknown:      '#555',
};

export default function AROverlay({ detections, onSelectBook }: Props) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      {detections.map((det) => {
        // bbox is normalized [x, y, w, h] relative to image size
        const left   = det.bbox[0] * width;
        const top    = det.bbox[1] * height;
        const bWidth = det.bbox[2] * width;

        return (
          <TouchableOpacity
            key={det.id}
            style={[styles.labelContainer, { left, top: top - 42 }]}
            onPress={() => onSelectBook(det)}
            activeOpacity={0.8}
          >
            <View style={[styles.label, { borderColor: STATUS_COLOR[det.readStatus ?? 'unknown'] }]}>
              <Text style={styles.labelTitle} numberOfLines={1}>{det.title}</Text>
              <Text style={styles.labelAuthor} numberOfLines={1}>{det.author}</Text>
            </View>
            <View style={[styles.connector, { height: 8, backgroundColor: STATUS_COLOR[det.readStatus ?? 'unknown'] }]} />
            {/* Bounding box outline */}
            <View style={[
              styles.bbox,
              {
                width: bWidth,
                height: det.bbox[3] * height,
                borderColor: STATUS_COLOR[det.readStatus ?? 'unknown'],
                top: 50,
                left: 0,
              },
            ]} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  labelContainer: { position: 'absolute' },
  label: {
    backgroundColor: 'rgba(13,13,13,0.85)',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    maxWidth: 160,
  },
  labelTitle:  { color: '#f7f4ef', fontSize: 10, fontWeight: '700', fontFamily: 'monospace' },
  labelAuthor: { color: '#aaa', fontSize: 9, fontFamily: 'monospace' },
  connector:   { width: 1, alignSelf: 'center' },
  bbox:        { position: 'absolute', borderWidth: 1.5, borderRadius: 2 },
});
