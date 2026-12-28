noor = [1, 0, 1, 1, 0, 0, 1, 0]
sam = [1, 0, 0, 1, 0, 0, 1, 1]

agree = 0
for a, b in zip(noor, sam):
    if a == b:
        agree += 1
print(f"They agree on {agree} of {len(noor)}")
for number, (a, b) in enumerate(zip(noor, sam), start=1):
    if a != b:
        print("Message", number, "needs a third look")
