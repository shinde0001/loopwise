def as_numbers(text):
    return tuple(int(part) for part in text.split("."))


have = "1.26.4"
need = "1.21"
print(as_numbers(have))
print(as_numbers(need))
print(as_numbers(have) >= as_numbers(need))
