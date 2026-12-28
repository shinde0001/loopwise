import numpy as np
from sklearn.linear_model import LogisticRegression

rides = np.array([float(part) for part in input().split()]).reshape(-1, 1)
left = np.array([int(part) for part in input().split()])
new = float(input())

model = LogisticRegression().fit(rides, left)
p = model.predict_proba([[new]])[0, 1]
print(f"p {p:.2f}")
print("leaves" if p >= 0.5 else "stays")
