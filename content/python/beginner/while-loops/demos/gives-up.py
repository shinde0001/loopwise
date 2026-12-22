answer = input("Minutes: ").strip()

if answer.isdigit():
    minutes = int(answer)
    print(f"Noted: {minutes} minutes.")
else:
    print("Please type a whole number.")
