count = 1
total = 0
answer = input("Minutes, or stop: ").strip()

while answer != "stop":
    total += int(answer)
    count += 1
    print(f"\nprobe: count {count}, total {total}")
    answer = input("Minutes, or stop: ").strip()

print(f"\nAverage: {total / count} minutes")
