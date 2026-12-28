count = int(input())
runs = [input().split() for _ in range(count)]

best = runs[0]
for run in runs:
    if int(run[1]) > int(best[1]):
        best = run
print(f"choose {best[0]} with {best[1]}")
