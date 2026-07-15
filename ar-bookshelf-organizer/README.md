# 📚 AR Bookshelf Organizer

> Augmented Reality meets your physical book collection — scan, identify, and organize your shelf in real time.

**1st Year Vacation Internship Project · 2025**

---

## 🏗️ Architecture

```
Mobile App (React Native + Expo)
        │
        ├── Node.js Backend (Express)
        │         ├── Open Library API  (book metadata)
        │         └── Python CV Service (FastAPI)
        │                   ├── OpenCV  (spine detection)
        │                   └── Tesseract OCR (text extraction)
        │
        └── Firebase  (Auth + Firestore)
```

See [`docs/architecture.md`](docs/architecture.md) for the full data-flow diagram.

---

## 🗂️ Project Structure

```
ar-bookshelf-organizer/
├── frontend/          # React Native (Expo) mobile app
├── backend/           # Node.js / Express REST API
├── cv-service/        # Python FastAPI CV + OCR microservice
└── docs/              # Architecture & API reference
```

---

## ✨ Features

| Feature | Description |
|---|---|
| 📷 Live Book Detection | Detects book spines via TFLite model or heuristic fallback |
| 🔍 Spine OCR | Tesseract reads title & author from each spine crop |
| 🏷️ AR Info Overlays | Floating labels with genre, rating, read status |
| 📚 Smart Library | Add, search, and filter your full collection |
| ⭐ Read Tracker | Tap a badge to cycle: want → reading → read |
| 🔗 Wishlist | Save books from any scanned shelf |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Mobile App | React Native (Expo), TypeScript |
| State Management | Zustand |
| Camera / AR | react-native-vision-camera |
| Backend | Node.js, Express |
| CV Microservice | Python, FastAPI, OpenCV |
| Object Detection | TensorFlow Lite |
| OCR | Tesseract (pytesseract) |
| Auth + Database | Firebase (Auth + Firestore) |
| Books Metadata | Open Library API |

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18
- Python ≥ 3.10
- Tesseract OCR installed (`brew install tesseract` / `apt install tesseract-ocr`)
- Android Studio or Xcode (for the mobile app)
- Firebase project (Auth + Firestore enabled)
- Expo CLI: `npm install -g expo-cli`

### 1 — Clone

```bash
git clone https://github.com/YOUR_USERNAME/ar-bookshelf-organizer.git
cd ar-bookshelf-organizer
```

### 2 — Environment variables

```bash
# Backend
cp backend/.env.example backend/.env
# Fill in Firebase credentials in backend/.env

# CV Service
cp cv-service/.env.example cv-service/.env
```

### 3 — Install dependencies

```bash
# Root + backend
npm install
cd backend && npm install && cd ..

# Frontend
cd frontend && npm install && cd ..

# Python CV service
cd cv-service && pip install -r requirements.txt && cd ..
```

### 4 — Run all services

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — CV Service
cd cv-service && python src/app.py

# Terminal 3 — Mobile App
cd frontend && expo start
```

---

## 📡 API Reference

### CV Service (`:8000`)

| Method | Path | Description |
|---|---|---|
| `POST` | `/detect` | Upload shelf image → book detections |
| `GET`  | `/health` | Health check |

### Backend (`:5000`)

| Method | Path | Description |
|---|---|---|
| `POST` | `/api/scan` | Full scan pipeline (image → enriched detections) |
| `GET`  | `/api/books/search?q=` | Search Open Library |
| `GET`  | `/api/books/:isbn` | Get book by ISBN |
| `GET`  | `/api/users/:uid/library` | Get user's library |
| `POST` | `/api/users/:uid/library` | Add book to library |
| `PATCH`| `/api/users/:uid/library/:bookId/status` | Update read status |
| `DELETE`|`/api/users/:uid/library/:bookId` | Remove book |
| `GET`  | `/api/users/:uid/wishlist` | Get wishlist |
| `POST` | `/api/users/:uid/wishlist` | Add to wishlist |
| `DELETE`|`/api/users/:uid/wishlist/:bookId` | Remove from wishlist |

---

## 🗓️ Project Timeline

| Week | Milestone |
|---|---|
| Week 1 | Research, setup, Firebase + Expo config |
| Week 2 | CV service: spine detection (heuristic → TFLite) |
| Week 3 | OCR pipeline: Tesseract integration + text parsing |
| Week 4 | Node.js backend + Open Library API integration |
| Week 5 | React Native UI: AR overlay, library, wishlist screens |
| Week 6 | Testing, polish, demo presentation |

---

## 🎯 Learning Objectives

1. Understand AR anchors and how overlays are positioned on real objects
2. Build an end-to-end CV pipeline: camera → detection → OCR → metadata
3. Integrate and parse third-party REST APIs (Open Library)
4. Develop a React Native app with real-time camera and state management
5. Design and implement a REST microservice architecture
6. Practice Firebase Auth + Firestore for user data persistence

---

## 🤝 Contributing

1. Fork the repo
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit: `git commit -m "Add: your feature"`
4. Push and open a Pull Request

---

## 👤 Author

**Your Name** · 1st Year · CS / IT  
Vacation Internship 2025  
GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)

---

## 📄 License

MIT — built for educational purposes as part of a 1st year internship project.
