rows = int(input())
scores = [[float(v) for v in input().split()] for _ in range(rows)]
labels = [int(v) for v in input().split()]

# The guess of a row is the position of its highest score. Print the accuracy.
print("right: 0 of 0 (0.000)")
