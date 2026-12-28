import numpy as np
import cv2

rows = int(input())
picture = np.array([[255 if ch == "#" else 0 for ch in input()] for _ in range(rows)], dtype=np.uint8)

count, _, stats, _ = cv2.connectedComponentsWithStats(picture)
print("groups:", count - 1)
print("areas:", sorted(int(a) for a in stats[1:, cv2.CC_STAT_AREA]))
