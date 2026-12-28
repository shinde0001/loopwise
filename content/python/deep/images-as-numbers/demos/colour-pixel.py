import numpy as np

picture = np.zeros((1, 3, 3), dtype=np.uint8)
picture[0, 0] = (255, 0, 0)
picture[0, 1] = (0, 255, 0)
picture[0, 2] = (0, 0, 255)

print("shape:", picture.shape)
print("bytes:", picture.nbytes)
print("third pixel:", picture[0, 2].tolist())
print("its red channel:", picture[0, 2, 2])
