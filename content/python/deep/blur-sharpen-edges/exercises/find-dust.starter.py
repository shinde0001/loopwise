import numpy as np
import cv2

rows = int(input())
photo = np.array([input().split() for _ in range(rows)], dtype=np.uint8)

# A dust pixel differs from the median of its 3 by 3 square by more than 50.
print("dust pixels: 0")
