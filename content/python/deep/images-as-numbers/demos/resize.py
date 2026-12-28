import numpy as np
import cv2

photo = np.array([
    [0, 0, 200, 200],
    [0, 0, 200, 200],
    [100, 100, 50, 50],
    [100, 100, 50, 50],
], dtype=np.uint8)

small = cv2.resize(photo, (2, 2), interpolation=cv2.INTER_AREA)
print(small.tolist())
wide = cv2.resize(photo, (8, 4), interpolation=cv2.INTER_NEAREST)
print("shape of the wide one:", wide.shape)
print("bytes:", photo.nbytes, small.nbytes, wide.nbytes)
