n = int(input())
names = set()

for i in range(n):
    names.add(input())

print(len(names), "customers")
print(", ".join(sorted(names)))
