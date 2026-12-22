count = 0
total = 0
answer = input().strip()

while answer != "stop":
    total += int(answer)
    count += 1
    answer = input().strip()

if count == 0:
    print("No trips")
else:
    print(f"Average: {total / count:.1f}")
