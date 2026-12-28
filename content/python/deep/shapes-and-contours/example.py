import numpy as np
import cv2

tray = np.zeros((14, 30), dtype=np.uint8)
cv2.circle(tray, (6, 6), 4, 210, -1)
cv2.circle(tray, (6, 6), 1, 0, -1)
cv2.rectangle(tray, (13, 4), (22, 5), 210, -1)
cv2.rectangle(tray, (24, 8), (27, 11), 210, -1)

_, black_white = cv2.threshold(tray, 127, 255, cv2.THRESH_BINARY)
outlines, _ = cv2.findContours(black_white, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
print("parts:", len(outlines))

for outline in sorted(outlines, key=lambda c: cv2.boundingRect(c)[0]):
    x, y, wide, high = cv2.boundingRect(outline)
    print(f"at x={x}: box {wide}x{high}, area {cv2.contourArea(outline):.0f}")
