def pay(balance, price):
    if price > balance:
        return balance, "Refused"
    return balance - price, "Paid"


balance = int(input())
trips = int(input())
for trip in range(trips):
    price = int(input())
    balance, answer = pay(balance, price)
    print(answer, balance)
print("On the card:", balance)
