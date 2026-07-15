import axios from 'axios';
import { Platform } from 'react-native';
import type { BookDetection } from '../utils/types';

const BASE_URL =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:8000'   // Android emulator → localhost
    : 'http://localhost:8000';  // iOS simulator

const API = axios.create({ baseURL: BASE_URL, timeout: 30000 });

export async function scanShelf(imagePath: string): Promise<BookDetection[]> {
  const formData = new FormData();
  formData.append('image', {
    uri: `file://${imagePath}`,
    type: 'image/jpeg',
    name: 'shelf.jpg',
  } as any);

  const { data } = await API.post<{ detections: BookDetection[] }>('/scan', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return data.detections;
}

export async function searchBook(query: string): Promise<BookDetection[]> {
  const { data } = await API.get('/books/search', { params: { q: query } });
  return data.results;
}
