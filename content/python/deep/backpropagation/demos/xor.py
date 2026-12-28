import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], float)
Y = np.array([[0], [1], [1], [0]], float)

rng = np.random.default_rng(0)
W1, b1 = rng.normal(0, 1, (4, 2)), np.zeros(4)
W2, b2 = rng.normal(0, 1, (1, 4)), np.zeros(1)

for epoch in range(501):
    Z = X @ W1.T + b1
    H = np.maximum(0, Z)
    P = H @ W2.T + b2
    loss = ((P - Y) ** 2).mean()
    if epoch in [0, 10, 50, 100, 500]:
        print(f"epoch {epoch:3d}: loss {loss:.4f}")
    if epoch == 0:
        print("before:", (np.round(P.ravel(), 2) + 0.0).tolist())

    dP = 2 * (P - Y) / len(X)
    dW2, db2 = dP.T @ H, dP.sum(0)
    dZ = (dP @ W2) * (Z > 0)
    dW1, db1 = dZ.T @ X, dZ.sum(0)

    W1, b1 = W1 - 0.1 * dW1, b1 - 0.1 * db1
    W2, b2 = W2 - 0.1 * dW2, b2 - 0.1 * db2

print("after: ", (np.round(P.ravel(), 2) + 0.0).tolist())
