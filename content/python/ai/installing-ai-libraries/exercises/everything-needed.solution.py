n = int(input())
needs = {}
for _ in range(n):
    name, rest = input().split(":")
    needs[name.strip()] = rest.split()
wanted = input().split()

found = set()
todo = list(wanted)
while todo:
    package = todo.pop()
    if package in found:
        continue
    found.add(package)
    for other in needs.get(package, []):
        todo.append(other)
print(len(found), "packages")
print(", ".join(sorted(found)))
