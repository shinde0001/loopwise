price = int(input())
coins = int(input())

back = coins * 50 - price
print("Fits exactly:", price % 50 == 0)
print("Enough:", back >= 0)
print("Less than one coin back:", 0 <= back < 50)
