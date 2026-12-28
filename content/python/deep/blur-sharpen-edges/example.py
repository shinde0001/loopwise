import numpy as np
import cv2

photo = np.full((5, 7), 60, dtype=np.uint8)
photo[:, 4:] = 180
photo[2, 1] = 250

blurred = cv2.blur(photo, (3, 3))
cleaned = cv2.medianBlur(photo, 3)
across = cv2.Sobel(cleaned, cv2.CV_16S, 1, 0)

print("photo  ", photo[2].tolist())
print("blur   ", blurred[2].tolist())
print("median ", cleaned[2].tolist())
print("across ", across[2].tolist())
print("edge pixels:", int((np.abs(across) > 100).sum()))
