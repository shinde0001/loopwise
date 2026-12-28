import numpy as np

change = int(input())
row = np.array(input().split(), dtype=np.uint8)

result = np.clip(row.astype(int) + change, 0, 255).astype(np.uint8)
print(result.tolist())
