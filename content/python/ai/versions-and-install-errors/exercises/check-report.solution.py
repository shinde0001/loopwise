def as_numbers(text):
    numbers = [int(part) for part in text.split(".")]
    while len(numbers) < 3:
        numbers.append(0)
    return tuple(numbers)


n = int(input())
problems = 0
for _ in range(n):
    name, have, need = input().split()
    if as_numbers(have) >= as_numbers(need):
        print(f"{name}: ok")
    else:
        print(f"{name}: too old (have {have}, need {need})")
        problems += 1
if problems == 0:
    print("All libraries are ready")
else:
    print(f"{problems} problem(s)")
