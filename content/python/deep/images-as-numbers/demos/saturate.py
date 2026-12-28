import numpy as np
import cv2

bright = np.array([[200, 250, 90]], dtype=np.uint8)
extra = np.array([[100, 100, 100]], dtype=np.uint8)

print("NumPy:", (bright + extra)[0].tolist())
print("OpenCV:", cv2.add(bright, extra)[0].tolist())
wide = bright.astype(int) + extra
print("wider numbers, then clip:", np.clip(wide, 0, 255)[0].tolist())
