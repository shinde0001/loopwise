import numpy as np
from sklearn.linear_model import LinearRegression

temperature = np.array([4, 8, 12, 16])
trips = np.array([60, 85, 100, 130])

model = LinearRegression()
model.fit(temperature, trips)
print("done")
