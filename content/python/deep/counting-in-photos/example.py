import numpy as np
import cv2

tray = np.full((10, 24), 15, dtype=np.uint8)
tray[1:5, 1:5] = 100
tray[5:9, 8:12] = 100
tray[2:6, 15:19] = 90
tray[1, 22] = 100
tray[8, 2:4] = 100

limit, black_white = cv2.threshold(tray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
count, labels, stats, _ = cv2.connectedComponentsWithStats(black_white)
print("limit chosen:", int(limit))
print("groups:", count - 1)

areas = sorted(int(stats[i, cv2.CC_STAT_AREA]) for i in range(1, count))
print("areas:", areas)
print("parts:", sum(1 for area in areas if area >= 5))
