import numpy as np
import cv2

rows = int(input())
picture = np.array([[255 if ch == "#" else 0 for ch in input()] for _ in range(rows)], dtype=np.uint8)
outlines, _ = cv2.findContours(picture, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

# For each part, from left to right, print: box 4x3
for outline in outlines:
    print(len(outline))
