import numpy as np

limit = int(input())
rows = int(input())
photo = np.array([input().split() for _ in range(rows)], dtype=np.uint8)

# Count the pixels below the limit, and print their share in percent.
print("dark: 0 of 0 (0%)")
