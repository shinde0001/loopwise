def invoice_numbers(year):
    count = 1
    while True:
        yield f"{year}-{count:03}"
        count += 1


numbers = invoice_numbers(int(input()))
while True:
    command = input()
    if command == "stop":
        break
    if command == "new":
        print(next(numbers))
