def receipt(name, minutes):
    cents = 100 + 10 * max(0, minutes - 30)
    return name + ": " + cents + " cents"


name = input()
minutes = int(input())
print(receipt(name, minutes))
