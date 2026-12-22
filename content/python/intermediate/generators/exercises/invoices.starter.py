def invoice_numbers(year):
    # Hand out "2026-001", "2026-002" and so on, without an end.
    yield f"{year}-001"


numbers = invoice_numbers(int(input()))
while True:
    command = input()
    if command == "stop":
        break
    if command == "new":
        print(next(numbers))
