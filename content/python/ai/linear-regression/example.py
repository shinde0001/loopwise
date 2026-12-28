import numpy as np
from sklearn.linear_model import LinearRegression

x = np.array([[1, 1.0], [2, 2.0], [3, 1.5], [4, 3.0], [5, 2.5], [6, 1.0], [2, 3.0], [3, 2.0]])
y = np.array([4.0, 7.5, 8.5, 12.0, 13.0, 14.0, 8.0, 9.5])

model = LinearRegression()
model.fit(x, y)
print("weights:", np.round(model.coef_, 2).tolist())
print("bias:", round(model.intercept_, 2))

p = model.predict(x)
print("loss:", round(np.mean((p - y) ** 2), 3))
print("new day:", round(model.predict([[4, 2.0]])[0], 2))
