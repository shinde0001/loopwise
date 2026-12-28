import numpy as np

np.seterr(all="ignore")
scores = np.array([1000.0, 999.0])

e = np.exp(scores)
print("direct", e.tolist())

e = np.exp(scores - scores.max())
print("shifted", np.round(e / e.sum(), 3).tolist())
