import numpy as np
from sklearn.neighbors import KNeighborsClassifier

x = np.array([[13, 13], [11, 8], [9, 11], [12, 9], [30, 9], [14, 12]])
y = np.array([0, 1, 1, 0, 0, 0])
new = np.array([[10, 9]])

for k in [1, 3, 5]:
    model = KNeighborsClassifier(n_neighbors=k).fit(x, y)
    print("k =", k, "answer", int(model.predict(new)[0]), "share who left", round(float(model.predict_proba(new)[0][1]), 2))
distances, places = KNeighborsClassifier(n_neighbors=3).fit(x, y).kneighbors(new)
print("three nearest rows:", places[0].tolist(), "gaps", np.round(distances[0], 2).tolist())
