text = "1.26.4"
numbers = []
for part in text.split("."):
    numbers.append(int(part))
print(numbers)
print(tuple(numbers) >= (1, 21))
