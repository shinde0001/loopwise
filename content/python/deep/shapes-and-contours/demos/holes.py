import numpy as np
import cv2

washer = np.zeros((15, 15), dtype=np.uint8)
cv2.circle(washer, (7, 7), 6, 255, -1)
cv2.circle(washer, (7, 7), 2, 0, -1)

outer, _ = cv2.findContours(washer, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
both, family = cv2.findContours(washer, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE)

print("outer only:", len(outer))
print("with holes:", len(both))
for number, info in enumerate(family[0]):
    print(number, "parent:", int(info[3]))
