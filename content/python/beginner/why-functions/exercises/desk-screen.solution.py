def print_hours():
    print("Open from 8 to 20.")


def print_prices():
    print("Start: 100 cents")
    print("Each minute: 15 cents")


def print_menu():
    print("Type hours, prices or stop.")


print_menu()
word = input()
while word != "stop":
    if word == "hours":
        print_hours()
    elif word == "prices":
        print_prices()
    else:
        print("Unknown word:", word)
        print_menu()
    word = input()
print("Goodbye")
