import numpy as np
from sklearn.linear_model import LinearRegression

x = np.array([[1], [2], [3], [4]])
y = np.array([3, 5, 7, 9])

model = LinearRegression()
model.fit(x, y)
print("weight:", np.round(model.coef_, 3).tolist())
print("bias:", round(model.intercept_, 3))
print("x = 5 gives:", np.round(model.predict([[5]]), 3).tolist())
print("score:", round(model.score(x, y), 3))
