minutes = [40, 8, 25]

print(sum(m for m in minutes if m > 10))
print(max(m * 2 for m in minutes))
print(any(m > 30 for m in minutes))
print(all(m > 10 for m in minutes))
