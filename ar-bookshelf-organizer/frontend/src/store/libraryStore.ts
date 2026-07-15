import { create } from 'zustand';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import type { Book, ReadStatus } from '../utils/types';

interface LibraryState {
  books: Book[];
  wishlist: Book[];
  loading: boolean;
  fetchBooks: () => Promise<void>;
  fetchWishlist: () => Promise<void>;
  addToLibrary: (book: Book) => Promise<void>;
  addToWishlist: (book: Book) => Promise<void>;
  removeFromWishlist: (bookId: string) => Promise<void>;
  updateReadStatus: (bookId: string, status: ReadStatus) => Promise<void>;
}

const uid = () => auth().currentUser?.uid ?? '';

export const useLibraryStore = create<LibraryState>((set, get) => ({
  books:    [],
  wishlist: [],
  loading:  false,

  fetchBooks: async () => {
    set({ loading: true });
    try {
      const snap = await firestore()
        .collection('users').doc(uid())
        .collection('library')
        .orderBy('addedAt', 'desc')
        .get();
      set({ books: snap.docs.map((d) => ({ id: d.id, ...d.data() } as Book)) });
    } finally {
      set({ loading: false });
    }
  },

  fetchWishlist: async () => {
    const snap = await firestore()
      .collection('users').doc(uid())
      .collection('wishlist')
      .orderBy('addedAt', 'desc')
      .get();
    set({ wishlist: snap.docs.map((d) => ({ id: d.id, ...d.data() } as Book)) });
  },

  addToLibrary: async (book) => {
    const ref = firestore()
      .collection('users').doc(uid())
      .collection('library').doc(book.id);
    await ref.set({ ...book, readStatus: 'want_to_read', addedAt: new Date().toISOString() });
    await get().fetchBooks();
  },

  addToWishlist: async (book) => {
    const ref = firestore()
      .collection('users').doc(uid())
      .collection('wishlist').doc(book.id);
    await ref.set({ ...book, addedAt: new Date().toISOString() });
    await get().fetchWishlist();
  },

  removeFromWishlist: async (bookId) => {
    await firestore()
      .collection('users').doc(uid())
      .collection('wishlist').doc(bookId)
      .delete();
    set({ wishlist: get().wishlist.filter((b) => b.id !== bookId) });
  },

  updateReadStatus: async (bookId, status) => {
    await firestore()
      .collection('users').doc(uid())
      .collection('library').doc(bookId)
      .update({ readStatus: status });
    set({
      books: get().books.map((b) => b.id === bookId ? { ...b, readStatus: status } : b),
    });
  },
}));
