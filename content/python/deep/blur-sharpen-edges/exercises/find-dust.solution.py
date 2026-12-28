import numpy as np
import cv2

rows = int(input())
photo = np.array([input().split() for _ in range(rows)], dtype=np.uint8)

middle = cv2.medianBlur(photo, 3)
difference = cv2.absdiff(photo, middle)
print("dust pixels:", int((difference > 50).sum()))
