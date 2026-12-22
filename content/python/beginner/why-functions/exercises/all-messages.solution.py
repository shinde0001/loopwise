def print_help():
    print("Flat tyre? Call 2210.")
    print("Open from 8 to 20.")


messages = int(input())
for number in range(1, messages + 1):
    print("Message", number)
    print_help()
