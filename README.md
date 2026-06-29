# 📚 AR Bookshelf Organizer

> Augmented Reality meets your physical book collection — scan, identify, and organize your shelf in real time.

**1st Year Vacation Internship Project · 2025**

---

## 🌐 Live Preview

Open `ar_bookshelf_organizer.html` directly in any browser — no server needed.

---

## 📖 About

AR Bookshelf Organizer is a mobile AR application concept that uses your device camera to scan physical book spines, recognize titles via OCR, and overlay rich metadata (genre, rating, read status) directly onto the shelf in real time. This project was built as a 1st year vacation internship project exploring the intersection of Augmented Reality, Computer Vision, and mobile development.

---

## 🗂️ Project Structure

```
ar-bookshelf-organizer/
│
├── ar_bookshelf_organizer.html   # Main website (self-contained, no dependencies)
├── README.md                     # You are here
│
├── assets/                       # (Add images, icons, screenshots here)
│   └── screenshots/
│
├── src/                          # (Future: app source code goes here)
│   ├── ar-engine/                # AR overlay & anchor logic
│   ├── ocr/                      # Spine OCR pipeline
│   ├── detection/                # Book spine object detection model
│   └── api/                      # Books API integration
│
└── docs/                         # (Future: architecture diagrams, report)
    └── architecture.md
```

---

## ✨ Features

| Feature | Description |
|---|---|
| 📷 Live Book Detection | Detects book spines in real time via camera |
| 🔍 Spine OCR | Reads title & author text from spines |
| 🏷️ AR Info Overlays | Floating labels with genre, rating, page count |
| 📚 Smart Shelf Sorting | Suggests reorganization by genre / author |
| ⭐ Read Tracker | Mark books as read / reading / want-to-read |
| 🔗 Wishlist Export | Export scanned titles to a shareable list |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| AR Engine | ARCore (Android) / ARKit (iOS) |
| Computer Vision | Python, OpenCV |
| Object Detection | TensorFlow Lite |
| OCR | Tesseract OCR |
| Mobile App | React Native |
| Backend | Node.js |
| Database / Auth | Firebase |
| Books Metadata | Open Library API / Google Books API |

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18
- Python ≥ 3.10
- Android Studio (for ARCore) or Xcode (for ARKit)
- Firebase project set up

### Clone the Repo

```bash
git clone https://github.com/YOUR_USERNAME/ar-bookshelf-organizer.git
cd ar-bookshelf-organizer
```

### View the Website

Just open the HTML file in your browser:

```bash
# macOS
open ar_bookshelf_organizer.html

# Windows
start ar_bookshelf_organizer.html

# Linux
xdg-open ar_bookshelf_organizer.html
```

### Install Dependencies (when app code is added)

```bash
# Frontend (React Native)
cd src/app
npm install

# Backend (Node.js)
cd src/api
npm install

# Python (OCR + CV)
cd src/ocr
pip install -r requirements.txt
```

---

## 🗓️ Project Timeline

| Week | Milestone |
|---|---|
| Week 1 | Research & Planning — AR frameworks, dataset collection |
| Week 2 | Book spine detection model training (TF Lite) |
| Week 3 | OCR pipeline integration (Tesseract + OpenCV) |
| Week 4 | AR overlay rendering & Books API integration |
| Week 5 | React Native app + Firebase sync |
| Week 6 | Testing, bug fixes & final demo presentation |

---

## 🎯 Learning Objectives

1. Understand AR anchors and how ARCore/ARKit work on mobile
2. Build an end-to-end CV pipeline: camera → detection → OCR
3. Integrate and parse third-party book metadata APIs
4. Develop a React Native app with real-time camera and AR overlay
5. Practice Agile sprints, standups, and code reviews
6. Deliver a technical report, architecture diagram, and demo

---

## 📸 Screenshots

> _Add screenshots of your app / prototype here as the project progresses._

```
assets/screenshots/hero.png
assets/screenshots/ar-overlay.png
assets/screenshots/shelf-scan.png
```

---

## 🤝 Contributing

This is an internship project, but suggestions are welcome!

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add: your feature"`
4. Push and open a Pull Request

---

## 📄 License

This project is for educational purposes as part of a 1st year CS/IT vacation internship.

---

## 👤 Author

**Your Name** · 1st Year · CS / IT  
Vacation Internship 2025  
GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)

---

> _"A reader lives a thousand lives before he dies."_ — George R.R. Martin
