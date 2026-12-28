import numpy as np

photo = np.full((2, 4), 200, dtype=np.uint8)
part = photo[:, 0:2]
own = photo[:, 0:2].copy()

part[0, 0] = 0
own[1, 1] = 9

print(photo.tolist())
print(own.tolist())
