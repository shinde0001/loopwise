import numpy as np

words = ["the", "river", "bank"]
x = np.array([[0.0, 0.0], [2.0, 0.0], [1.0, 1.0]])
w_query = np.array([[1.0, 0.0], [1.0, 0.0]])
w_key = np.array([[1.0, 0.0], [0.0, 1.0]])
w_value = np.array([[0.0, 1.0], [1.0, 0.0]])

query = x @ w_query
key = x @ w_key
value = x @ w_value
scores = query @ key.T / np.sqrt(2)
shares = np.exp(scores) / np.exp(scores).sum(axis=1, keepdims=True)
new = shares @ value

print("bank asks:", query[2].tolist())
for word, share in zip(words, shares[2]):
    print(f"  {word:6} share {share:.2f}")
print("bank takes:", np.round(new[2], 2).tolist())
