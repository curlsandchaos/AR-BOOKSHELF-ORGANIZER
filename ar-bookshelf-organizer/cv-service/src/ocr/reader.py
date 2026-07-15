"""
SpineOCR
========
Reads text from a cropped book-spine image using Tesseract OCR,
then heuristically splits the result into title and author.
"""

import re
import cv2
import numpy as np
import pytesseract
from PIL import Image


TESSERACT_CONFIG = r"--oem 3 --psm 6"   # Assume uniform block of text


class SpineOCR:
    def read(self, cv_img: np.ndarray) -> str:
        """Pre-process spine crop and extract text with Tesseract."""
        processed = self._preprocess(cv_img)
        pil_img   = Image.fromarray(processed)
        text      = pytesseract.image_to_string(pil_img, config=TESSERACT_CONFIG)
        return text.strip()

    def parse_title_author(self, raw_text: str) -> tuple[str, str]:
        """
        Naive heuristic:
        - Lines in ALL CAPS → likely title
        - Mixed-case lines  → likely author
        Falls back to first line = title, second line = author.
        """
        lines = [l.strip() for l in raw_text.splitlines() if l.strip()]
        if not lines:
            return ("Unknown Title", "Unknown Author")

        title_lines  = [l for l in lines if l.isupper()]
        author_lines = [l for l in lines if not l.isupper() and re.search(r"[A-Z]", l)]

        title  = " ".join(title_lines)  if title_lines  else lines[0]
        author = " ".join(author_lines) if author_lines else (lines[1] if len(lines) > 1 else "")

        return (self._clean(title), self._clean(author))

    # ── Private ──────────────────────────────────────────────

    def _preprocess(self, img: np.ndarray) -> np.ndarray:
        """
        Spines are often vertical — rotate 90°, upscale, sharpen,
        then binarize for better OCR accuracy.
        """
        h, w = img.shape[:2]
        # Rotate if portrait (spine is taller than wide after crop)
        if h > w:
            img = cv2.rotate(img, cv2.ROTATE_90_CLOCKWISE)

        # Upscale
        img = cv2.resize(img, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC)

        # Grayscale
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

        # Sharpen
        kernel = np.array([[0, -1, 0], [-1, 5, -1], [0, -1, 0]])
        sharpened = cv2.filter2D(gray, -1, kernel)

        # Adaptive threshold
        binary = cv2.adaptiveThreshold(
            sharpened, 255,
            cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
            cv2.THRESH_BINARY, 31, 2
        )
        return binary

    def _clean(self, text: str) -> str:
        return re.sub(r"[^A-Za-z0-9 '\-.,&]", "", text).strip()
