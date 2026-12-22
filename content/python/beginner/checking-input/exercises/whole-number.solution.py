typed = input().strip()

if typed.isdigit():
    minutes = int(typed)
    print(f"Minutes: {minutes}")
else:
    print("Please type a whole number")
