customers = float(input())
holiday = float(input())

z = 1 * customers + 2 * holiday - 3.5
print(f"{z:.1f}")
if z > 0:
    print("send")
else:
    print("wait")
