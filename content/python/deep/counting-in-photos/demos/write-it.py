import numpy as np
import cv2

tray = np.full((12, 30), 20, dtype=np.uint8)
tray[1:6, 1:6] = 180
tray[1:6, 8:13] = 180
tray[3, 6:8] = 180
tray[7:11, 20:24] = 180
tray[2, 25] = 200

_, black_white = cv2.threshold(tray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
for name, picture in [("as it is", black_white), ("after erosion", cv2.erode(black_white, np.ones((3, 3), np.uint8)))]:
    count, _, stats, _ = cv2.connectedComponentsWithStats(picture)
    areas = [int(a) for a in stats[1:, cv2.CC_STAT_AREA] if a >= 4]
    print(name, "parts:", len(areas), "areas:", sorted(areas))
