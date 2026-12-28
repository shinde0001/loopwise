import numpy as np
from sklearn.linear_model import LinearRegression

x = np.array([float(part) for part in input().split()]).reshape(-1, 1)
y = np.array([float(part) for part in input().split()])

model = LinearRegression().fit(x, y)
print(f"Weight {model.coef_[0]:.2f}, bias {model.intercept_:.2f}")
print(f"Score {model.score(x, y):.2f}")
