answer = input("Minutes: ").strip()

while not answer.isdigit():
    print("Please type a whole number, such as 12.")
    answer = input("Minutes: ").strip()

minutes = int(answer)
print(f"Noted: {minutes} minutes.")
