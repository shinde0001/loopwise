import numpy as np
import cv2

photo = np.full((8, 10), 60, dtype=np.uint8)
photo[2:6, 3:8] = 180
photo[1, 1] = 255
photo[6, 8] = 250

for name, picture in [("raw", photo), ("median", cv2.medianBlur(photo, 3))]:
    across = cv2.Sobel(picture, cv2.CV_16S, 1, 0)
    down = cv2.Sobel(picture, cv2.CV_16S, 0, 1)
    strength = np.abs(across) + np.abs(down)
    print(name, "edge pixels:", int((strength > 200).sum()))
