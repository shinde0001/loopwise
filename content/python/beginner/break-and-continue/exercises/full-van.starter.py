room = 12

while True:
    answer = input().strip()
    if answer == "end":
        break
    bikes = int(answer)
    room -= bikes

print(f"Loaded: {12 - room}")
