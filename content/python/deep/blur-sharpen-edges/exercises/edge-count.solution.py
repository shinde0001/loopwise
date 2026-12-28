import numpy as np
import cv2

limit = int(input())
rows = int(input())
photo = np.array([input().split() for _ in range(rows)], dtype=np.uint8)

clean = cv2.medianBlur(photo, 3)
across = cv2.Sobel(clean, cv2.CV_16S, 1, 0)
down = cv2.Sobel(clean, cv2.CV_16S, 0, 1)
edges = (np.abs(across) > limit) | (np.abs(down) > limit)
print("edge pixels:", int(edges.sum()))
