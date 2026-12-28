import numpy as np

rows = int(input())
photo = np.array([input().split() for _ in range(rows)], dtype=np.uint8)

# Print the size, the number of bytes, and the mean with one decimal.
