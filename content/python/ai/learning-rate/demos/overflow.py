big = 1e200
print(big * big)
print(big * big - big * big)
try:
    print(big ** 2)
except OverflowError:
    print("** stops with an OverflowError")
