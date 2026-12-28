def as_numbers(text):
    numbers = [int(part) for part in text.split(".")]
    while len(numbers) < 3:
        numbers.append(0)
    return tuple(numbers)


have = input().strip()
need = input().strip()

if as_numbers(have) >= as_numbers(need):
    print("ok")
else:
    print(f"too old: have {have}, need {need}")
