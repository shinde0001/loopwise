import numpy as np
import cv2

photo = np.full((5, 8), 30, dtype=np.uint8)
cv2.rectangle(photo, (1, 1), (6, 3), 200, -1)
photo[2, 4] = 40

print(photo.shape, photo.dtype)
print("bytes:", photo.nbytes)
for row in photo:
    print(" ".join(f"{v:3d}" for v in row))
print("pixel at row 2, column 4:", photo[2, 4])

tube = photo[1:4, 1:7]
print("tube: darkest", tube.min(), "brightest", tube.max())
print("mean of all:", round(float(photo.mean()), 2))
print("mean of the tube:", round(float(tube.mean()), 2))
