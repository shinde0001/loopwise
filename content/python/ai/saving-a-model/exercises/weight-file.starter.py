import json

count = int(input())
weights = {}
for _ in range(count):
    name, value = input().split()
    weights[name] = float(value)

# Write weights.json, read it back, print the columns from the largest absolute weight, then "Same: ...".
