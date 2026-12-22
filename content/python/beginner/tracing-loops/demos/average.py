count = 1
total = 0
answer = input("Minutes, or stop: ").strip()

while answer != "stop":
    total += int(answer)
    count += 1
    answer = input("Minutes, or stop: ").strip()

print(f"\nAverage: {total / count} minutes")
