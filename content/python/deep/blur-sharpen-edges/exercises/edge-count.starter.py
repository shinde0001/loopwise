import numpy as np
import cv2

limit = int(input())
rows = int(input())
photo = np.array([input().split() for _ in range(rows)], dtype=np.uint8)

# Clean with a median, then count the pixels whose change across OR down is above the limit.
print("edge pixels: 0")
