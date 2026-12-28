import numpy as np

z = np.array([-2.0, -0.5, 0.0, 0.5, 2.0])
sigmoid = 1 / (1 + np.exp(-z))
relu = np.maximum(0, z)

print("z      ", z.tolist())
print("sigmoid", np.round(sigmoid, 3).tolist())
print("tanh   ", np.round(np.tanh(z), 3).tolist())
print("relu   ", relu.tolist())

scores = np.array([2.0, 1.0, 0.0])
e = np.exp(scores)
p = e / e.sum()
print("softmax", np.round(p, 3).tolist(), round(float(p.sum()), 3))
