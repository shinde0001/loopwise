minutes = [12, 45, 8, 60]

total = 0
running = []
for m in minutes:
    total += m
    running.append(total)

gaps = []
for i in range(len(minutes) - 1):
    gaps.append(minutes[i + 1] - minutes[i])

print(running)
print(gaps)
