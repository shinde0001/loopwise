typed = input().strip()

if typed == "":
    print("Please type your age")
elif not typed.isdigit():
    print("Please use only digits")
elif int(typed) < 1 or int(typed) > 120:
    print("Please check the age")
else:
    print("Thank you")
