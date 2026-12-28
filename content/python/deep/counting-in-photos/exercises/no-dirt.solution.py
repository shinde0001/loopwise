import numpy as np
import cv2

least = int(input())
rows = int(input())
picture = np.array([[255 if ch == "#" else 0 for ch in input()] for _ in range(rows)], dtype=np.uint8)

count, _, stats, _ = cv2.connectedComponentsWithStats(picture)
areas = [int(a) for a in stats[1:, cv2.CC_STAT_AREA]]
parts = sum(1 for a in areas if a >= least)
print("parts:", parts)
print("dirt:", len(areas) - parts)
