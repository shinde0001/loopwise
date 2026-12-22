count = 1
total = 0
answer = input().strip()

while answer != "stop":
    total = int(answer)
    count += 1
    answer = input().strip()

print(f"Average: {total / count:.1f}")
