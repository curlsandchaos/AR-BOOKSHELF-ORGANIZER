import React, { useRef, useState, useCallback } from 'react';
import {
  StyleSheet, View, Text, TouchableOpacity,
  ActivityIndicator, Alert, Dimensions,
} from 'react-native';
import { Camera, useCameraDevices, useFrameProcessor } from 'react-native-vision-camera';
import { useFocusEffect } from '@react-navigation/native';
import { usePermissions } from '../hooks/usePermissions';
import AROverlay from '../components/AROverlay';
import ScanResultCard from '../components/ScanResultCard';
import { scanShelf } from '../services/scanService';
import type { BookDetection } from '../utils/types';

const { width, height } = Dimensions.get('window');

export default function ARScanScreen() {
  const camera = useRef<Camera>(null);
  const { cameraGranted, requestCamera } = usePermissions();
  const devices = useCameraDevices();
  const device = devices.back;

  const [isActive, setIsActive] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [detections, setDetections] = useState<BookDetection[]>([]);
  const [selectedBook, setSelectedBook] = useState<BookDetection | null>(null);

  useFocusEffect(
    useCallback(() => {
      setIsActive(true);
      return () => setIsActive(false);
    }, [])
  );

  const handleScan = async () => {
    if (!camera.current) return;
    try {
      setScanning(true);
      setDetections([]);
      const photo = await camera.current.takePhoto({ qualityPrioritization: 'quality' });
      const results = await scanShelf(photo.path);
      setDetections(results);
    } catch (err) {
      Alert.alert('Scan Failed', 'Could not process the shelf. Try better lighting.');
    } finally {
      setScanning(false);
    }
  };

  if (!cameraGranted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>Camera access needed to scan your shelf.</Text>
        <TouchableOpacity style={styles.permissionBtn} onPress={requestCamera}>
          <Text style={styles.permissionBtnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!device) return <ActivityIndicator style={{ flex: 1 }} color="#00e5ff" />;

  return (
    <View style={styles.container}>
      <Camera
        ref={camera}
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={isActive}
        photo
      />

      {/* AR Corner Brackets */}
      <View style={styles.bracketTL} />
      <View style={styles.bracketTR} />
      <View style={styles.bracketBL} />
      <View style={styles.bracketBR} />

      {/* AR Overlay for detections */}
      <AROverlay
        detections={detections}
        onSelectBook={setSelectedBook}
      />

      {/* Top label */}
      <View style={styles.topBar}>
        <Text style={styles.topBarText}>AR SHELF SCANNER</Text>
        <View style={styles.statusDot} />
      </View>

      {/* Scan button */}
      <View style={styles.bottomBar}>
        {scanning ? (
          <ActivityIndicator size="large" color="#00e5ff" />
        ) : (
          <TouchableOpacity style={styles.scanBtn} onPress={handleScan}>
            <Text style={styles.scanBtnText}>SCAN SHELF</Text>
          </TouchableOpacity>
        )}
        {detections.length > 0 && (
          <Text style={styles.detectionCount}>{detections.length} books detected</Text>
        )}
      </View>

      {/* Book detail card */}
      {selectedBook && (
        <ScanResultCard
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
        />
      )}
    </View>
  );
}

const BRACKET = 28;
const styles = StyleSheet.create({
  container:           { flex: 1, backgroundColor: '#000' },
  permissionContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0d0d0d', padding: 32 },
  permissionText:      { color: '#fff', fontSize: 16, textAlign: 'center', marginBottom: 20 },
  permissionBtn:       { backgroundColor: '#00e5ff', paddingHorizontal: 28, paddingVertical: 12, borderRadius: 6 },
  permissionBtnText:   { color: '#0d0d0d', fontWeight: '700', fontSize: 14 },

  topBar:   { position: 'absolute', top: 56, left: 0, right: 0, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 8 },
  topBarText: { color: '#00e5ff', fontFamily: 'monospace', fontSize: 12, letterSpacing: 3 },
  statusDot:  { width: 6, height: 6, borderRadius: 3, backgroundColor: '#00e5ff', opacity: 0.8 },

  bottomBar:    { position: 'absolute', bottom: 48, left: 0, right: 0, alignItems: 'center', gap: 12 },
  scanBtn:      { backgroundColor: '#00e5ff', paddingHorizontal: 40, paddingVertical: 14, borderRadius: 6 },
  scanBtnText:  { color: '#0d0d0d', fontWeight: '800', fontSize: 14, letterSpacing: 2 },
  detectionCount: { color: 'rgba(255,255,255,0.6)', fontFamily: 'monospace', fontSize: 11 },

  bracketTL: { position:'absolute', top:80, left:24, width:BRACKET, height:BRACKET, borderTopWidth:2, borderLeftWidth:2, borderColor:'#00e5ff' },
  bracketTR: { position:'absolute', top:80, right:24, width:BRACKET, height:BRACKET, borderTopWidth:2, borderRightWidth:2, borderColor:'#00e5ff' },
  bracketBL: { position:'absolute', bottom:120, left:24, width:BRACKET, height:BRACKET, borderBottomWidth:2, borderLeftWidth:2, borderColor:'#00e5ff' },
  bracketBR: { position:'absolute', bottom:120, right:24, width:BRACKET, height:BRACKET, borderBottomWidth:2, borderRightWidth:2, borderColor:'#00e5ff' },
});
