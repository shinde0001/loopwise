n = int(input())
for _ in range(n):
    name, have, need = input().split()
    # Print `name: ok` or `name: too old (have X, need Y)`.
    print(name)
print("All libraries are ready")
