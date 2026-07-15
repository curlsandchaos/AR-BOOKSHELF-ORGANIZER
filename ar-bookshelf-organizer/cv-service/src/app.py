from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import numpy as np
import cv2
from PIL import Image
import io

from detection.detector import BookSpineDetector
from ocr.reader import SpineOCR

app = FastAPI(title="AR Bookshelf CV Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

detector = BookSpineDetector()
ocr      = SpineOCR()


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/detect")
async def detect_books(image: UploadFile = File(...)):
    """
    Accepts a shelf image, detects book spines, runs OCR,
    and returns bounding boxes + title/author strings.
    """
    if not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image.")

    contents = await image.read()
    pil_img  = Image.open(io.BytesIO(contents)).convert("RGB")
    cv_img   = cv2.cvtColor(np.array(pil_img), cv2.COLOR_RGB2BGR)

    # 1. Detect bounding boxes of book spines
    boxes = detector.detect(cv_img)

    # 2. For each box, crop and run OCR
    detections = []
    for box in boxes:
        x, y, w, h = box["x"], box["y"], box["w"], box["h"]
        crop = cv_img[y : y + h, x : x + w]
        text = ocr.read(crop)
        title, author = ocr.parse_title_author(text)

        ih, iw = cv_img.shape[:2]
        detections.append({
            "title":      title,
            "author":     author,
            "confidence": box["confidence"],
            # normalized bbox [x, y, w, h] in 0-1 range
            "bbox": [x / iw, y / ih, w / iw, h / ih],
        })

    return {"detections": detections, "count": len(detections)}


if __name__ == "__main__":
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
