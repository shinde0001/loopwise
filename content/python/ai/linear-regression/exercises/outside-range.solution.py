import numpy as np
from sklearn.linear_model import LinearRegression

temperature = np.array([float(part) for part in input().split()]).reshape(-1, 1)
trips = np.array([float(part) for part in input().split()])
new = float(input())

model = LinearRegression().fit(temperature, trips)
guess = model.predict([[new]])[0]
print(f"{guess:.0f} trips")
if new < temperature.min() or new > temperature.max():
    print("Outside the known days")
