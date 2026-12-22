room = 12

while True:
    answer = input().strip()
    if answer == "end":
        break
    bikes = int(answer)
    if bikes > room:
        print(f"Skip {bikes}")
        continue
    room -= bikes
    if room == 0:
        print("Full")
        break

print(f"Loaded: {12 - room}")
