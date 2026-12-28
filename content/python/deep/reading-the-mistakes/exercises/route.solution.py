limit = float(input())
rows = int(input())

kept = 0
wrong = 0
for _ in range(rows):
    probability, guess, truth = input().split()
    if float(probability) >= limit:
        kept += 1
        if guess != truth:
            wrong += 1
print(f"kept {kept}, wrong {wrong}, person {rows - kept}")
