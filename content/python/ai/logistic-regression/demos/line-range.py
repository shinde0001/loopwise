from sklearn.linear_model import LinearRegression

rides = [[2], [4], [6], [8], [10], [12]]
left = [1, 1, 1, 0, 0, 0]
model = LinearRegression().fit(rides, left)
for r in [0, 7, 20]:
    print(r, "rides ->", round(float(model.predict([[r]])[0]), 2))
