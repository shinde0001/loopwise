import math

W1 = [[2, -1], [-1, 1]]
W2 = [[1, 1], [0, 1]]


def multiply(table, numbers):
    return [sum(w * n for w, n in zip(row, numbers)) for row in table]


def norm(numbers):
    mean = sum(numbers) / len(numbers)
    spread = math.sqrt(sum((n - mean) ** 2 for n in numbers) / len(numbers))
    return [(n - mean) / spread if spread else 0.0 for n in numbers]


came_in = [float(word) for word in input().split()]

hidden = [max(h, 0) for h in multiply(W1, came_in)]
out = multiply(W2, hidden)
added = [a + b for a, b in zip(came_in, out)]
result = norm(added)
print("added", " ".join(f"{a:.2f}" for a in added))
print("result", " ".join(f"{r:.2f}" for r in result))
