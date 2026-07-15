# Architecture — AR Bookshelf Organizer

## System Overview

```
┌─────────────────────────────────────────────────────────┐
│                  Mobile App (React Native)               │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐ │
│  │ AR Scan  │  │ Library  │  │ Wishlist │  │Profile │ │
│  │  Screen  │  │  Screen  │  │  Screen  │  │ Screen │ │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └───┬────┘ │
│       │              │              │             │      │
│  ┌────▼──────────────▼──────────────▼─────────────▼───┐ │
│  │           Zustand State (authStore / libraryStore)  │ │
│  └────────────────────────┬────────────────────────────┘ │
└───────────────────────────┼─────────────────────────────┘
                            │ HTTP / Firebase SDK
          ┌─────────────────┼──────────────────────┐
          │                 │                       │
   ┌──────▼──────┐   ┌──────▼──────┐        ┌──────▼──────┐
   │   Node.js   │   │  Firebase   │        │  Python CV  │
   │   Backend   │   │  Firestore  │        │  Service    │
   │  (Express)  │   │  + Auth     │        │  (FastAPI)  │
   └──────┬──────┘   └─────────────┘        └──────┬──────┘
          │                                         │
   ┌──────▼──────┐                          ┌──────▼──────┐
   │ Open Library│                          │  OpenCV +   │
   │     API     │                          │  Tesseract  │
   └─────────────┘                          │  + TFLite   │
                                            └─────────────┘
```

## Data Flow — Shelf Scan

```
1. User taps "Scan Shelf"
2. Camera captures photo (react-native-vision-camera)
3. Image POSTed to Node.js backend  →  /api/scan
4. Backend forwards image to Python CV service  →  /detect
5. CV service:
     a. BookSpineDetector  → bounding boxes per spine
     b. SpineOCR           → title + author text per box
     c. Returns detections[]
6. Backend enriches each detection via Open Library API
7. Enriched detections returned to mobile app
8. AROverlay renders floating labels anchored to bbox positions
9. User taps a label → ScanResultCard shown
10. User saves book → Firestore  users/{uid}/library/{bookId}
```

## Directory Structure

```
ar-bookshelf-organizer/
├── frontend/          React Native (Expo) mobile app
│   └── src/
│       ├── screens/   AR Scan, Library, Wishlist, Profile, Auth
│       ├── components/ AROverlay, ScanResultCard, ReadStatusBadge
│       ├── navigation/ RootNavigator, AuthStack, MainTabs
│       ├── store/     Zustand stores (auth, library)
│       ├── services/  scanService (HTTP to backend)
│       ├── hooks/     usePermissions
│       └── utils/     TypeScript types
│
├── backend/           Node.js / Express REST API
│   └── src/
│       ├── routes/    scan, books, users
│       ├── controllers/
│       ├── services/  booksService (Open Library)
│       ├── middleware/ auth (Firebase token verify)
│       └── config/    firebase admin
│
├── cv-service/        Python FastAPI microservice
│   └── src/
│       ├── detection/ BookSpineDetector (TFLite + heuristic)
│       └── ocr/       SpineOCR (Tesseract)
│
└── docs/              Architecture, API reference
```
