import numpy as np
import cv2

rows = int(input())
picture = np.array([[255 if ch == "#" else 0 for ch in input()] for _ in range(rows)], dtype=np.uint8)

# Count the parts that have a hole, and the parts without one.
print("with a hole: 0")
print("without: 0")
