export type ReadStatus = 'read' | 'reading' | 'want_to_read' | 'all';

export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  coverUrl: string;
  pageCount: number;
  publishedYear: number;
  description?: string;
  rating?: number;
  readStatus: ReadStatus;
  isbn?: string;
  addedAt: string;
}

export interface BookDetection extends Book {
  // Normalized bounding box [x, y, width, height] in 0-1 range
  bbox: [number, number, number, number];
  confidence: number;
}

export interface ScanResult {
  detections: BookDetection[];
  scanId: string;
  timestamp: string;
}

export interface User {
  uid: string;
  email: string;
  displayName: string;
}
