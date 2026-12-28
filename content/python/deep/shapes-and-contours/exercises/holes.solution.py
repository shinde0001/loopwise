import numpy as np
import cv2

rows = int(input())
picture = np.array([[255 if ch == "#" else 0 for ch in input()] for _ in range(rows)], dtype=np.uint8)
outlines, family = cv2.findContours(picture, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE)

holed = 0
plain = 0
for number in range(len(outlines)):
    first_child, parent = int(family[0][number][2]), int(family[0][number][3])
    if parent == -1:
        if first_child != -1:
            holed += 1
        else:
            plain += 1
print("with a hole:", holed)
print("without:", plain)
