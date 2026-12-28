import numpy as np

square = np.array([[10, 10, 10], [10, 100, 10], [10, 10, 10]])
box = np.ones((3, 3)) / 9
sharpen = np.array([[0, -1, 0], [-1, 5, -1], [0, -1, 0]])

print("blur:", round(float((square * box).sum()), 2))
print("sharpen:", int((square * sharpen).sum()))
print("median:", int(np.median(square)))
