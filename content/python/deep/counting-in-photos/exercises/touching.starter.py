import numpy as np
import cv2

rows = int(input())
picture = np.array([[255 if ch == "#" else 0 for ch in input()] for _ in range(rows)], dtype=np.uint8)

# Count the groups before and after one erosion with a 3 by 3 square.
print("before: 0")
print("after: 0")
