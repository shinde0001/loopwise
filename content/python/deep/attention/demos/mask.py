import numpy as np

scores = np.array([[2.0, 1.0, 1.0], [1.0, 2.0, 1.0], [1.0, 1.0, 2.0]])
later = np.triu(np.ones((3, 3), dtype=bool), k=1)
scores[later] = -np.inf
shares = np.exp(scores) / np.exp(scores).sum(axis=1, keepdims=True)
for row in shares:
    print([round(float(s), 2) for s in row])
