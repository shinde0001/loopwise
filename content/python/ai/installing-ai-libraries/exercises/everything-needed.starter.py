n = int(input())
needs = {}
for _ in range(n):
    name, rest = input().split(":")
    needs[name.strip()] = rest.split()
wanted = input().split()

# Collect the wanted packages and everything they need, directly or not.
found = set()
print(len(found), "packages")
print(", ".join(sorted(found)))
