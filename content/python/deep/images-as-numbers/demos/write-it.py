import numpy as np
import cv2

photo = np.full((6, 10), 20, dtype=np.uint8)
cv2.rectangle(photo, (1, 1), (8, 4), 180, -1)
photo[2, 5] = 31
photo[3, 5] = 31

plate = photo[1:5, 1:9]
print("mean of the photo:", round(float(photo.mean()), 1))
print("mean of the plate:", round(float(plate.mean()), 1))
print("dark pixels on the plate:", int((plate < 100).sum()))
