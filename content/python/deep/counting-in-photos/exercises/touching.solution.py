import numpy as np
import cv2

rows = int(input())
picture = np.array([[255 if ch == "#" else 0 for ch in input()] for _ in range(rows)], dtype=np.uint8)

square = np.ones((3, 3), dtype=np.uint8)
print("before:", cv2.connectedComponents(picture)[0] - 1)
print("after:", cv2.connectedComponents(cv2.erode(picture, square))[0] - 1)
