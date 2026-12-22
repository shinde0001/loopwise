n = int(input())
names = []

for i in range(n):
    names.append(input())

print(len(names), "customers")
print(", ".join(names))
