import numpy as np
import cv2

block = np.zeros((7, 8), dtype=np.uint8)
block[1:5, 1:5] = 255

short, _ = cv2.findContours(block, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
full, _ = cv2.findContours(block, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)

print("corner points:", short[0].reshape(-1, 2).tolist())
print("all boundary points:", len(full[0]))
print("pixels:", int((block > 0).sum()))
print("area:", cv2.contourArea(short[0]))
print("length:", cv2.arcLength(short[0], True))
