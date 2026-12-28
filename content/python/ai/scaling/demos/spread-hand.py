values = [10, 14, 10, 14]

mean = sum(values) / len(values)
distances = [v - mean for v in values]
squares = [d * d for d in distances]
spread = (sum(squares) / len(squares)) ** 0.5

print("mean", mean)
print("distances", distances)
print("squares", squares)
print("spread", spread)
print("scaled", [(v - mean) / spread for v in values])
