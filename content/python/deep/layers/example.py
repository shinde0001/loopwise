import numpy as np

W1 = np.array([[1, 1], [1, 1]])
b1 = np.array([-0.5, -1.5])
W2 = np.array([[1, -2]])
b2 = np.array([-0.5])

sensors = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
hidden = (sensors @ W1.T + b1 > 0).astype(int)
alarm = (hidden @ W2.T + b2 > 0).astype(int)

for x, h, a in zip(sensors.tolist(), hidden.tolist(), alarm.tolist()):
    print(x, "hidden", h, "alarm", a[0])
