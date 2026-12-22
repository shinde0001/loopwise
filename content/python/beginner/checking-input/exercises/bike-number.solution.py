typed = input().strip()

if typed.isdigit() and len(typed) == 4 and typed != "0000":
    print(f"Bike {typed} is reserved")
else:
    print("A bike number has 4 digits")
