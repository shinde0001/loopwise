import numpy as np
from sklearn.linear_model import LogisticRegression

x = np.array([[2, 3], [3, 2], [4, 2], [6, 1], [9, 0], [12, 1], [14, 0], [16, 0]])
y = np.array([1, 1, 1, 1, 0, 0, 0, 0])

model = LogisticRegression()
model.fit(x, y)
print("weights:", np.round(model.coef_[0], 2).tolist())
print("bias:", round(float(model.intercept_[0]), 2))

new = [[5, 1]]
p = model.predict_proba(new)[0, 1]
print("p of leaving:", round(float(p), 2))
print("answer:", int(model.predict(new)[0]))
