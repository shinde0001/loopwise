n = int(input())
pairs = [input().split(";") for _ in range(n)]

# Keep the good lines, sort them, and print them with numbers.
for name, trips in pairs:
    print(f"{name}: {trips}")
