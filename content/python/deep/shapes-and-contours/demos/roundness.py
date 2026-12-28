import math
import numpy as np
import cv2

for name, wide, high in [("square", 8, 8), ("plate", 12, 6), ("bar", 24, 3)]:
    picture = np.zeros((12, 30), dtype=np.uint8)
    picture[2:2 + high, 2:2 + wide] = 255
    outline = cv2.findContours(picture, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)[0][0]
    area = cv2.contourArea(outline)
    length = cv2.arcLength(outline, True)
    print(name, round(4 * math.pi * area / length ** 2, 2))
