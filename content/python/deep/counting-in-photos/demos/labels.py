import numpy as np
import cv2

picture = np.array([
    [255, 255, 0, 0, 0],
    [255, 0, 0, 255, 0],
    [0, 0, 255, 255, 0],
], dtype=np.uint8)

count, labels = cv2.connectedComponents(picture)
print("returned:", count)
print("groups:", count - 1)
print(labels.tolist())
