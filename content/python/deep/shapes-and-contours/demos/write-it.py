import numpy as np
import cv2

tray = np.zeros((16, 34), dtype=np.uint8)
cv2.circle(tray, (6, 7), 5, 200, -1)
cv2.circle(tray, (6, 7), 2, 0, -1)
cv2.rectangle(tray, (14, 6), (25, 7), 200, -1)
cv2.rectangle(tray, (27, 9), (31, 13), 200, -1)

_, black_white = cv2.threshold(tray, 127, 255, cv2.THRESH_BINARY)
outlines, family = cv2.findContours(black_white, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE)

found = []
for number, outline in enumerate(outlines):
    first_child, parent = int(family[0][number][2]), int(family[0][number][3])
    if parent != -1:
        continue
    x, y, wide, high = cv2.boundingRect(outline)
    if first_child != -1:
        kind = "washer"
    elif wide >= 3 * high:
        kind = "bolt"
    else:
        kind = "nut"
    found.append((x, kind))

for x, kind in sorted(found):
    print(kind)
