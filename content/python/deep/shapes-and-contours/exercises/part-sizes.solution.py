import numpy as np
import cv2

rows = int(input())
picture = np.array([[255 if ch == "#" else 0 for ch in input()] for _ in range(rows)], dtype=np.uint8)
outlines, _ = cv2.findContours(picture, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

boxes = sorted(cv2.boundingRect(outline) for outline in outlines)
for x, y, wide, high in boxes:
    print(f"box {wide}x{high}")
