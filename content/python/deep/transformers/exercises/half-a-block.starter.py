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

# The small network: W1, then relu (negative becomes 0), then W2.
# Then add the list that came in, and even the sum out with norm().
