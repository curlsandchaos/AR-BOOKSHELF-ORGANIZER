"""
BookSpineDetector
=================
Uses a TFLite object-detection model (SSD MobileNet fine-tuned on book spines)
to locate individual book spines in a shelf image.

If no model file is found it falls back to a simple vertical-strip heuristic
so the rest of the pipeline can be tested without a trained model.
"""

import os
import numpy as np
import cv2
from pathlib import Path

MODEL_PATH = Path(__file__).parent.parent.parent / "models" / "spine_detector.tflite"
CONF_THRESHOLD = 0.45


class BookSpineDetector:
    def __init__(self):
        self.interpreter = None
        self._load_model()

    def _load_model(self):
        if not MODEL_PATH.exists():
            print("[Detector] No TFLite model found — using heuristic fallback.")
            return
        try:
            import tflite_runtime.interpreter as tflite
            self.interpreter = tflite.Interpreter(model_path=str(MODEL_PATH))
            self.interpreter.allocate_tensors()
            self.input_details  = self.interpreter.get_input_details()
            self.output_details = self.interpreter.get_output_details()
            print("[Detector] TFLite model loaded.")
        except Exception as e:
            print(f"[Detector] Failed to load model: {e}. Using fallback.")

    def detect(self, cv_img: np.ndarray) -> list[dict]:
        """Returns list of {x, y, w, h, confidence} dicts (pixel coords)."""
        if self.interpreter:
            return self._detect_tflite(cv_img)
        return self._detect_heuristic(cv_img)

    def _detect_tflite(self, cv_img: np.ndarray) -> list[dict]:
        ih, iw = cv_img.shape[:2]
        input_shape = self.input_details[0]["shape"]
        h, w = input_shape[1], input_shape[2]

        resized = cv2.resize(cv_img, (w, h))
        inp = np.expand_dims(resized.astype(np.uint8), axis=0)

        self.interpreter.set_tensor(self.input_details[0]["index"], inp)
        self.interpreter.invoke()

        boxes   = self.interpreter.get_tensor(self.output_details[0]["index"])[0]
        scores  = self.interpreter.get_tensor(self.output_details[2]["index"])[0]

        results = []
        for box, score in zip(boxes, scores):
            if score < CONF_THRESHOLD:
                continue
            ymin, xmin, ymax, xmax = box
            results.append({
                "x": int(xmin * iw),
                "y": int(ymin * ih),
                "w": int((xmax - xmin) * iw),
                "h": int((ymax - ymin) * ih),
                "confidence": float(score),
            })
        return results

    def _detect_heuristic(self, cv_img: np.ndarray) -> list[dict]:
        """
        Fallback: convert to grayscale, find vertical edges,
        and cluster them into probable book spine columns.
        """
        ih, iw = cv_img.shape[:2]
        gray  = cv2.cvtColor(cv_img, cv2.COLOR_BGR2GRAY)
        blurred = cv2.GaussianBlur(gray, (5, 5), 0)
        edges = cv2.Canny(blurred, 50, 150)

        # Sum vertical edges per column
        col_sums = edges.sum(axis=0)
        threshold = col_sums.mean() * 1.5

        in_spine  = False
        spine_start = 0
        spines    = []

        for x, val in enumerate(col_sums):
            if not in_spine and val > threshold:
                in_spine = True
                spine_start = x
            elif in_spine and val <= threshold:
                in_spine = False
                width = x - spine_start
                if 10 < width < iw // 3:
                    spines.append({
                        "x": spine_start,
                        "y": int(ih * 0.05),
                        "w": width,
                        "h": int(ih * 0.90),
                        "confidence": 0.6,
                    })

        return spines
