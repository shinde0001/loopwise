import numpy as np
import cv2

kernel = np.array([[0, -1, 0], [-1, 5, -1], [0, -1, 0]])
soft = np.array([[100, 100, 120, 150, 170, 170]] * 3, dtype=np.uint8)
flat = np.full((3, 3), 100, dtype=np.uint8)

print("before:", soft[1].tolist())
print("after: ", cv2.filter2D(soft, -1, kernel)[1].tolist())
print("flat:  ", cv2.filter2D(flat, -1, kernel)[1].tolist())
