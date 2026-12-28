import numpy as np
from sklearn.linear_model import LinearRegression

x = np.array([[1], [2], [3], [4], [5]])
y = np.array([3.0, 5.5, 6.5, 9.5, 11.0])
model = LinearRegression().fit(x, y)
p = model.predict(x)

loss = np.mean((p - y) ** 2)
guess_mean = np.mean((y.mean() - y) ** 2)
print("loss of the line:", round(loss, 3))
print("loss of always the mean:", round(guess_mean, 3))
print("1 - line / mean:", round(1 - loss / guess_mean, 4))
print("model.score:", round(model.score(x, y), 4))
