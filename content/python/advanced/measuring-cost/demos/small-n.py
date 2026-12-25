n = 10

heavy = 0
for i in range(n):
    heavy += 1000

pairs = 0
for i in range(n):
    for j in range(n):
        pairs += 1

print("O(n), 1000 steps each:", heavy)
print("O(n * n), 1 step each:", pairs)
