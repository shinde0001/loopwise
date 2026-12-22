count = 0
total = 0
answer = input("Minutes, or stop: ").strip()

while answer != "stop":
    count += 1
    total += int(answer)
    answer = input("Minutes, or stop: ").strip()

print(f"\n{count} trips, {total} minutes")
