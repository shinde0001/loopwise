count = int(input())
rows = [input().split() for _ in range(count)]

best = min(rows, key=lambda r: float(r[2]))
print(f"best {best[0]}")
later = rows[rows.index(best) + 1:]
if any(float(r[1]) < float(best[1]) and float(r[2]) > float(best[2]) for r in later):
    print("overfitting after that")
else:
    print("no overfitting seen")
