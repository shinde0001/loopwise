import numpy as np
import cv2

for name, lamp, part in [("good lamp", 60, 200), ("weak lamp", 15, 90)]:
    tray = np.full((6, 12), lamp, dtype=np.uint8)
    tray[1:5, 1:5] = part
    tray[1:5, 7:11] = part
    _, fixed = cv2.threshold(tray, 127, 255, cv2.THRESH_BINARY)
    limit, automatic = cv2.threshold(tray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    print(name, "fixed:", cv2.connectedComponents(fixed)[0] - 1,
          "otsu:", cv2.connectedComponents(automatic)[0] - 1, "at", int(limit))
