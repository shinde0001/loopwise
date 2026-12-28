import numpy as np
import cv2

strip = np.array([[200, 200, 60, 60, 200, 200]] * 3, dtype=np.uint8)
signed = cv2.Sobel(strip, cv2.CV_16S, 1, 0)
cut = cv2.Sobel(strip, cv2.CV_8U, 1, 0)

print("photo ", strip[1].tolist())
print("signed", signed[1].tolist())
print("bytes ", cut[1].tolist())
