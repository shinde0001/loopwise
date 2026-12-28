import math

numbers = [float(word) for word in input().split()]

mean = sum(numbers) / len(numbers)
spread = math.sqrt(sum((n - mean) ** 2 for n in numbers) / len(numbers))
if spread == 0:
    result = [0.0 for n in numbers]
else:
    result = [(n - mean) / spread for n in numbers]
print(" ".join(f"{r:.2f}" for r in result))
