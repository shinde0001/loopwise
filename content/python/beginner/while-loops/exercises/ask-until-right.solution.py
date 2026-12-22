answer = input().strip()

while not (answer.isdigit() and 1 <= int(answer) <= 240):
    print("Please type 1 to 240")
    answer = input().strip()

minutes = int(answer)
print(f"Noted: {minutes} minutes")
