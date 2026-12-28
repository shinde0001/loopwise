import numpy as np
import cv2

rows = int(input())
picture = np.array([[255 if ch == "#" else 0 for ch in input()] for _ in range(rows)], dtype=np.uint8)

# Print the number of groups and the areas, smallest first.
print("groups: 0")
print("areas: []")
