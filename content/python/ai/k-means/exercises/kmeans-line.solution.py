values = [float(v) for v in input().split()]
centres = [float(v) for v in input().split()]

rounds = 0
while True:
    rounds += 1
    groups = [[] for _ in centres]
    for value in values:
        best = 0
        for i in range(1, len(centres)):
            if abs(value - centres[i]) < abs(value - centres[best]):
                best = i
        groups[best].append(value)
    moved = []
    for i in range(len(centres)):
        if groups[i]:
            moved.append(sum(groups[i]) / len(groups[i]))
        else:
            moved.append(centres[i])
    if moved == centres:
        break
    centres = moved

print("Rounds:", rounds)
print("Centres:", " ".join(f"{c:.1f}" for c in centres))
