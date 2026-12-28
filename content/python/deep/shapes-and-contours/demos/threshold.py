import numpy as np
import cv2

row = np.array([[30, 90, 126, 127, 128, 200]], dtype=np.uint8)
_, cut = cv2.threshold(row, 127, 255, cv2.THRESH_BINARY)
print(cut[0].tolist())
_, low = cv2.threshold(row, 60, 255, cv2.THRESH_BINARY)
print(low[0].tolist())
