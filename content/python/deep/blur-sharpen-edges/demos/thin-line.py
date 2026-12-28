import numpy as np
import cv2

plate = np.full((5, 5), 200, dtype=np.uint8)
plate[:, 2] = 40

print("photo ", plate[2].tolist())
print("blur  ", cv2.blur(plate, (3, 3))[2].tolist())
print("median", cv2.medianBlur(plate, 3)[2].tolist())
