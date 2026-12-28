import numpy as np
import cv2

picture = np.array([[(255, 0, 0), (0, 255, 0), (0, 0, 255)]], dtype=np.uint8)
grey = cv2.cvtColor(picture, cv2.COLOR_BGR2GRAY)

print("before:", picture.shape)
print("after:", grey.shape)
print("blue, green, red as grey:", grey[0].tolist())
