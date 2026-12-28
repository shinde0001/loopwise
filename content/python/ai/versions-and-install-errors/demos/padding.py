def as_numbers(text):
    return tuple(int(part) for part in text.split("."))


print(as_numbers("1.21") >= as_numbers("1.21.0"))
print(as_numbers("1.21.0") >= as_numbers("1.21"))
