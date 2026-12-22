typed = input("Minutes (a whole number, for example 25): ")
typed = typed.strip()

if typed == "":
    print("Nothing was typed. Please enter the minutes.")
elif not typed.isdigit():
    print(f"'{typed}' is not a whole number. Please use only digits.")
elif int(typed) < 1 or int(typed) > 1440:
    print("A trip takes from 1 to 1440 minutes.")
else:
    minutes = int(typed)
    print(f"Price: {minutes * 5} cents")
