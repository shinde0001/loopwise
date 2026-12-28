size = int(input())
rights = [int(v) for v in input().split()]
scores = [r / size for r in rights]

print(f"Mean: {sum(scores) / len(scores):.2f}")
print(f"Lowest: {min(scores):.2f}")
print(f"Highest: {max(scores):.2f}")
