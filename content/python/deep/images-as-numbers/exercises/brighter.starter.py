import numpy as np

change = int(input())
row = np.array(input().split(), dtype=np.uint8)

# This wraps around: 200 plus 100 becomes 44. Repair it.
result = row + np.uint8(change % 256)
print(result.tolist())
