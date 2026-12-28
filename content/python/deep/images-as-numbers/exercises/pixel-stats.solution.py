import numpy as np

rows = int(input())
photo = np.array([input().split() for _ in range(rows)], dtype=np.uint8)

print(f"size: {photo.shape[0]} rows, {photo.shape[1]} columns")
print("bytes:", photo.nbytes)
print(f"mean: {photo.mean():.1f}")
