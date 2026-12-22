total = 0

while True:
    answer = input("Minutes, or stop: ").strip()
    if answer == "stop":
        break
    if not answer.isdigit():
        print("Not a whole number, not added.")
        continue
    total += int(answer)

print(f"\nTotal: {total} minutes")
