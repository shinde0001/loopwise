typed = " 2000 "
typed = typed.strip()
if not typed.isdigit():
    print("Please use only digits.")
elif int(typed) > 1440:
    print("That is longer than a day.")
else:
    print("Thank you.")
