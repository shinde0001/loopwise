waiting = [int(part) for part in input().split()]

moves = 0
for i in range(1, len(waiting)):
    j = i
    while j > 0 and waiting[j - 1] > waiting[j]:
        waiting[j - 1], waiting[j] = waiting[j], waiting[j - 1]
        moves += 1
        j -= 1

print(waiting)
print(f"Moves: {moves}")
