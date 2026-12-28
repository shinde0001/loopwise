import numpy as np

limit = int(input())
rows = int(input())
photo = np.array([input().split() for _ in range(rows)], dtype=np.uint8)

dark = int((photo < limit).sum())
print(f"dark: {dark} of {photo.size} ({100 * dark / photo.size:.0f}%)")
