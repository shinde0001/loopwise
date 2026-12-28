import numpy as np
from sklearn.linear_model import LinearRegression

temperature = np.array([[4], [8], [12], [16], [20], [24]])
trips = np.array([60, 85, 100, 130, 155, 170])
model = LinearRegression().fit(temperature, trips)

for degrees in [10, 22, 60, -30]:
    print(degrees, "degrees:", round(model.predict([[degrees]])[0]), "trips")
