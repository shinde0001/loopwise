import numpy as np
import cv2

strip = np.array([[10, 20, 30, 40, 50]], dtype=np.uint8)
print(cv2.blur(strip, (3, 1)).tolist())
