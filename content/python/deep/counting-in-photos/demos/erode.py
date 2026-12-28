import numpy as np
import cv2

tray = np.zeros((9, 16), dtype=np.uint8)
tray[1:6, 1:6] = 255
tray[1:6, 8:13] = 255
tray[3, 6:8] = 255

small = cv2.erode(tray, np.ones((3, 3), dtype=np.uint8))
for name, picture in [("before", tray), ("eroded", small)]:
    count, _, stats, _ = cv2.connectedComponentsWithStats(picture)
    print(name, count - 1, [int(a) for a in stats[1:, cv2.CC_STAT_AREA]])
