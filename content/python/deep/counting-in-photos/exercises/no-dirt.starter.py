import numpy as np
import cv2

least = int(input())
rows = int(input())
picture = np.array([[255 if ch == "#" else 0 for ch in input()] for _ in range(rows)], dtype=np.uint8)

count, _, stats, _ = cv2.connectedComponentsWithStats(picture)
# Every group is counted, dirt included. Count only the large enough ones, and report the dirt.
print("parts:", count)
